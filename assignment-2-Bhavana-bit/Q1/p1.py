# Write Answers for part 1 here
num = list(map(int,input()))
prime_num = list(filter(lambda n:n>1 and not any (n % i==0 for i in range (2,int(n**0.5)+1)),num))
print(prime_num)
#iam taking the rollnumber  as input and converting the digits into array
