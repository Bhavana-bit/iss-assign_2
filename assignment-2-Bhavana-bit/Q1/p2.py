# Write Answers for part 2 here
#iam taking the rollnumber  as input and converting the digits into array
num = list(map(int,input()))
odd_num = list(filter(lambda x:x%2!=0,num))
print(odd_num)
