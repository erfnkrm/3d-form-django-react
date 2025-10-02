import requests
import json

# API configuration
API_URL = "http://127.0.0.1:8000/api/contacts/"
TOKEN = "Token f95e6e068d0d2d6daf6cec5a2bcdf855aaf0f02f"

# Set up headers with authentication
headers = {
    "Authorization": TOKEN,
    "Content-Type": "application/json"
}

try:
    # Make GET request to the API
    response = requests.get(API_URL, headers=headers)
    
    # Check if request was successful
    if response.status_code == 200:
        # Parse JSON response
        contacts = response.json()
        
        # Extract and print emails
        print("Emails from contacts:")
        for contact in contacts:
            if 'email' in contact:
                print(f"{contact['id']}- {contact['email']}")
    else:
        print(f"Error: Received status code {response.status_code}")
        print("Response:", response.text)
        
except requests.exceptions.RequestException as e:
    print(f"Request failed: {e}")