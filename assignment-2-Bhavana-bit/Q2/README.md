## Follow the File Structure and add Assumptions in this Readme file
Execution instructions:
The code loops through all JSON files in the specified folder.It flattens each JSON file into key-value pairs and writes them into a CSV file named output.csv.
The CSV will contain a flat structure of all the key-value pairs from all the JSON files in the folder.

Assumptions:
All files in the specified directory are valid JSON files. If there are any non-JSON files, they are ignored by the code.
The JSON files contain nested structures (dictionaries and lists), which the code flattens into a simpler structure for CSV export.
The output CSV will have two columns:

Key: Represents the hierarchical key from the JSON structure.
Value: The associated value for that key, which may be a string, number, or other primitive data type.
