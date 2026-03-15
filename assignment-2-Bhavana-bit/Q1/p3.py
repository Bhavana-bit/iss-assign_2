# Write Answers for part 3 here
#iam taking the rollnumber  as input and converting the digits into array
num = list(map(int,input()))
even_num = list(filter(lambda x:x%2==0,num))
print(even_num)
