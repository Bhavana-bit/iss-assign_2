# Write answers for Q2 here
import os
import json
import csv

# Path where JSON files are stored
json_folder = "/home/s-s-v-m-bhavana/assignment-2-Bhavana-bit/Q2/free-json-datasets/datasets"  # Adjust this path if necessary

# Dictionary to store all JSON data
data_dict = {}

# Loop through all files in the folder
for filename in os.listdir(json_folder):
    if filename.endswith(".json"):  # Process only JSON files
        file_path = os.path.join(json_folder, filename)
        with open(file_path, "r", encoding="utf-8") as file:
            data_dict[filename] = json.load(file)  # Load JSON into dictionary

# Function to recursively flatten JSON into key-value pairs
def flatten_json(data, parent_key='', result={}):
    """ Recursively flatten JSON data into key-value pairs """
    if isinstance(data, dict):
        for key, value in data.items():
            new_key = f"{parent_key}.{key}" if parent_key else key
            flatten_json(value, new_key, result)
    elif isinstance(data, list):
        for index, item in enumerate(data):
            new_key = f"{parent_key}[{index}]"
            flatten_json(item, new_key, result)
    else:
        result[parent_key] = data

    return result

# Path to save the CSV file inside Q2 folder
csv_file_path = "/home/s-s-v-m-bhavana/assignment-2-Bhavana-bit/Q2/output.csv"

# Open CSV file for writing
with open(csv_file_path, "w", newline="", encoding="utf-8") as csvfile:
    writer = csv.writer(csvfile)
    
    # Write header (Columns: Key and Value)
    writer.writerow(["Key", "Value"])

    # Process each JSON file
    for filename, json_data in data_dict.items():
        flattened_data = flatten_json(json_data)
        
        # Write each key-value pair to the CSV file and print to terminal
        for key, value in flattened_data.items():
            # Print to terminal
            print(f"Key: {key} | Value: {value}")
            
            # Write to CSV file
            writer.writerow([key, value])
