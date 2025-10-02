from rest_framework import serializers
from .models import Contact
from dns import resolver as dns_resolver  # type: ignore
from dns.exception import DNSException  # type: ignore

class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = '__all__'

    def validate_email(self, value: str) -> str:
        # Basic DRF/Django email format is already enforced by the model field and frontend.
        # Add MX DNS check to reduce junk/random domains.
        email = value.strip()
        if '@' not in email:
            raise serializers.ValidationError('Invalid email address.')

        domain = email.split('@', 1)[1].lower()

        # Quick TLD sanity: letters only, length 2-24
        if '.' not in domain:
            raise serializers.ValidationError('Email domain is invalid.')
        tld = domain.rsplit('.', 1)[-1]
        if not tld.isalpha() or not (2 <= len(tld) <= 24):
            raise serializers.ValidationError('Email domain TLD is invalid.')

        # Mandatory MX check with short timeout
        try:
            answers = dns_resolver.resolve(domain, 'MX', lifetime=2.0)
            if not answers:  # pragma: no cover
                raise serializers.ValidationError('Email domain has no MX records.')
        except DNSException:
            raise serializers.ValidationError('Email domain does not accept mail (no MX records).')
        except Exception:
            # Any unexpected failure is treated as invalid to avoid accepting junk
            raise serializers.ValidationError('Email domain validation failed.')
        return email