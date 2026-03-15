## Follow the File Structure and add Assumptions in this Readme file

    Code Execution and Assumptions:

    Qa)
    A new account is added to the accounts collection with details like account_id, limit, and products.
    Assumption: No duplicate account_id exists.

    Qb)
    Multiple customer records are inserted into the customer collection, each having username, address, birthdate, email, and linked accounts.
    Assumption: No duplicate username, and accounts and tier_and_details are correctly linked.

    Qc)
    Finds transactions with stock symbols "nvda" or "amzn" in the transactions collection.
    Assumption: Relevant transactions exist in the collection with those symbols.

    Qd)
    Counts documents in accounts, transactions, and customers collections and prints the count.
    Assumption: Collections contain accurate data.

    Qe)
    Updates the amount of a specific transaction (symbol "nvda", transaction_code "buy", account_id 794875) to 5000.
    Assumption: The transaction exists and can be updated.
 
    

    
    
 
 
