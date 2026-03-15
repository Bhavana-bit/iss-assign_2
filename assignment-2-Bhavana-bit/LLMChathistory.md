Q1)
1. How to convert string of numbers into array of numbers to perform operations in python.

Response:
# Example string of numbers
number_string = "20241656546"

# Convert the string into a list of numbers
number_list = [int(digit) for digit in number_string]

# Print the result
print(number_list)


Q2)

1. How to load json files from a folder to python dictionary
import os
import json

# Folder path containing JSON files
folder_path = '/path/to/your/json/folder'

# Dictionary to store JSON data from all files
data_dict = {}

# Loop through each file in the folder
for filename in os.listdir(folder_path):
    if filename.endswith('.json'):  # Process only JSON files
        file_path = os.path.join(folder_path, filename)
        
        # Open and load JSON file
        with open(file_path, 'r', encoding='utf-8') as file:
            data_dict[filename] = json.load(file)

# Print the data dictionary containing all JSON content
print(data_dict)
 
2. How to print keys from json files and to display list in terminal
import os
import json

# Folder path containing JSON files
folder_path = '/path/to/your/json/folder'

# Function to recursively flatten JSON and get keys
def get_keys(data, parent_key='', keys_list=None):
    if keys_list is None:
        keys_list = []
    
    if isinstance(data, dict):
        for key, value in data.items():
            new_key = f"{parent_key}.{key}" if parent_key else key
            keys_list.append(new_key)  # Add the key to the list
            get_keys(value, new_key, keys_list)  # Recurse for nested dictionaries
    elif isinstance(data, list):
        for index, item in enumerate(data):
            new_key = f"{parent_key}[{index}]"
            get_keys(item, new_key, keys_list)  # Recurse for lists
    
    return keys_list

# Dictionary to store all JSON data
data_dict = {}

# Loop through each file in the folder
for filename in os.listdir(folder_path):
    if filename.endswith('.json'):  # Process only JSON files
        file_path = os.path.join(folder_path, filename)
        
        # Open and load JSON file
        with open(file_path, 'r', encoding='utf-8') as file:
            data_dict[filename] = json.load(file)

# Loop through the loaded data and print keys for each file
for filename, json_data in data_dict.items():
    print(f"Keys from {filename}:")
    keys = get_keys(json_data)
    print(keys)  # Print the list of keys for the current JSON file
    print("-" * 50)  # Separator

3. How to write a Python program to extract all key-value pairs from the JSON data and save them into a CSV file. The CSV file should contain columns for Key and Value.

import os
import json
import csv

# Folder path containing JSON files
folder_path = '/path/to/your/json/folder'

# Function to recursively flatten JSON and get key-value pairs
def flatten_json(data, parent_key='', result=None):
    """ Recursively flatten JSON data into key-value pairs """
    if result is None:
        result = {}
    
    if isinstance(data, dict):
        for key, value in data.items():
            new_key = f"{parent_key}.{key}" if parent_key else key
            flatten_json(value, new_key, result)  # Recurse for nested dictionaries
    elif isinstance(data, list):
        for index, item in enumerate(data):
            new_key = f"{parent_key}[{index}]"
            flatten_json(item, new_key, result)  # Recurse for lists
    else:
        result[parent_key] = data  # Add key-value pair to result

    return result

# Path where you want to save the CSV file
csv_file_path = '/path/to/save/your/csv/output.csv'

# Dictionary to store all JSON data
data_dict = {}

# Loop through each file in the folder
for filename in os.listdir(folder_path):
    if filename.endswith('.json'):  # Process only JSON files
        file_path = os.path.join(folder_path, filename)
        
        # Open and load JSON file
        with open(file_path, 'r', encoding='utf-8') as file:
            data_dict[filename] = json.load(file)

# Open CSV file for writing
with open(csv_file_path, 'w', newline='', encoding='utf-8') as csvfile:
    writer = csv.writer(csvfile)
    
    # Write header (Columns: Key and Value)
    writer.writerow(["Key", "Value"])
    
    # Process each JSON file
    for filename, json_data in data_dict.items():
        flattened_data = flatten_json(json_data)  # Flatten the JSON data
        
        # Write each key-value pair to the CSV file
        for key, value in flattened_data.items():
            writer.writerow([key, value])  # Write to CSV
    
    print(f"CSV file has been saved at {csv_file_path}")

Q3)
1.How to import the tables from csv files in mySQL.
In the Data Import Wizard, you'll have several options. For importing CSV data, select Import from Self-Contained File.
Browse and select your CSV file (for example, employees.csv).
