// Write answers for q4 here
//Qa)
db.accounts.insertOne({
  "account_id": 470650,
  "limit": 10000,
  "products": [
    "CurrencyService",
    "Commodity",
    "InvestmentStock"
  ]
});

//Qb)
db.customer.insertMany([
  {
    "username": "bhavana",
    "name": "Bhavana",
    "address": "Vishakhapatnam",
    "birthdate": {"$date": 54439275000},
    "email": "bhavana@example.com",
    "accounts": [
      470650,
      443178
    ],
    "tier_and_details": {
      "b5f19cb532fa436a9be2cf1d7d1cac8a": {
        "tier": "Silver",
        "benefits": [
          "dedicated account representative"
        ],
        "active": true,
        "id": "b5f19cb532fa436a9be2cf1d7d1cac8a"
      }
    }
  },
  {
    "username": "veeku",
    "name": "Veeku",
    "address": "Bhimavaram",
    "birthdate": {"$date": 32339275000},
    "email": "veeku@example.com",
    "accounts": [
      370650,
      123178
    ],
    "tier_and_details": {
      "f9b28bb3834d4467b63497fbc6bc23bb": {
        "tier": "Gold",
        "benefits": [
          "priority customer support"
        ],
        "active": true,
        "id": "f9b28bb3834d4467b63497fbc6bc23bb"
      }
    }
  },
  {
    "username": "chandini",
    "name": "Chandini",
    "address": "Srikakulam",
    "birthdate": {"$date": 82339275000},
    "email": "chandini@example.com",
    "accounts": [
      570650,
      283178
    ],
    "tier_and_details": {
      "ec1d4bb3457f476bafbe2f4ab702d70a": {
        "tier": "Platinum",
        "benefits": [
          "access to exclusive offers"
        ],
        "active": true,
        "id": "ec1d4bb3457f476bafbe2f4ab702d70a"
      }
    }
  },
  {
    "username": "vandy",
    "name": "Vandana",
    "address": "Hyderabad",
    "birthdate": {"$date": 66339275000},
    "email": "vandy@example.com",
    "accounts": [
      670650,
      343178
    ],
    "tier_and_details": {
      "ab4d5bfebc3d4fb78c3276b0b4231b5f": {
        "tier": "Bronze",
        "benefits": [
          "no annual fee"
        ],
        "active": true,
        "id": "ab4d5bfebc3d4fb78c3276b0b4231b5f"
      }
    }
  },
  {
    "username": "mounika",
    "name": "Mounika",
    "address": "Guntur",
    "birthdate": {"$date": 49339275000},
    "email": "mounika@example.com",
    "accounts": [
      870650,
      453178
    ],
    "tier_and_details": {
      "d8e61b7c28d745de89c5f7cb3967b321": {
        "tier": "Silver",
        "benefits": [
          "discounts on selected services"
        ],
        "active": true,
        "id": "d8e61b7c28d745de89c5f7cb3967b321"
      }
    }
  }
]);

//Qc)
db.transactions.find({
  "transactions.symbol": { "$in": ["nvda", "amzn"] }
});

//Qd)
var accountsCount = db.accounts.countDocuments();
print("accounts count: " + accountsCount);

var transactionsCount = db.transactions.countDocuments();
print("transactions count: " + transactionsCount);

var customersCount = db.customers.countDocuments();
print("customers count: " + customersCount);

//Qe)
db.transactions.updateOne(
  { "account_id": 794875, "transactions.symbol": "nvda", "transactions.transaction_code": "buy" },
  { $set: { "transactions.$.amount": 5000 } }
);

