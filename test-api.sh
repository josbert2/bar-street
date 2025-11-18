#!/bin/bash

# Bar Stock API Test Script
API_URL="http://localhost:3001"

echo "🧪 Testing Bar Stock API"
echo "========================"
echo ""

# 1. Register
echo "1️⃣ Registering new bar..."
REGISTER_RESPONSE=$(curl -s -X POST $API_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@bar.com",
    "password": "12345678",
    "barName": "Mi Bar Test",
    "barSlug": "mi-bar-test"
  }')

echo "$REGISTER_RESPONSE" | jq '.'
TOKEN=$(echo "$REGISTER_RESPONSE" | jq -r '.access_token')

if [ "$TOKEN" == "null" ] || [ -z "$TOKEN" ]; then
  echo "❌ Registration failed"
  exit 1
fi

echo "✅ Registration successful!"
echo "Token: $TOKEN"
echo ""

# 2. Get current user
echo "2️⃣ Getting current user..."
curl -s $API_URL/auth/me \
  -H "Authorization: Bearer $TOKEN" | jq '.'
echo ""

# 3. Create drinks
echo "3️⃣ Creating drinks..."

curl -s -X POST $API_URL/drinks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Cerveza Artesanal",
    "category": "Beer",
    "basePrice": 5000,
    "minPrice": 3000,
    "maxPrice": 8000,
    "volatility": 0.15,
    "elasticity": 0.6
  }' | jq '.'

curl -s -X POST $API_URL/drinks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Pisco Sour",
    "category": "Cocktail",
    "basePrice": 7000,
    "minPrice": 5000,
    "maxPrice": 10000,
    "volatility": 0.2,
    "elasticity": 0.8
  }' | jq '.'

echo "✅ Drinks created!"
echo ""

# 4. List drinks
echo "4️⃣ Listing all drinks..."
curl -s $API_URL/drinks \
  -H "Authorization: Bearer $TOKEN" | jq '.'

echo ""
echo "🎉 Test completed!"
echo ""
echo "💾 Save this token for future requests:"
echo "   export TOKEN=$TOKEN"
