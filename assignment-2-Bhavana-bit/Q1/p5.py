# Write Answers for part 5 here
num =  list(map(int,input()))
count1=0
count2=0
count3=0
for x in num:
    if x % 2 == 0:
       count1 +=1
    if x % 3 == 0:
       count2 +=1
    if x % 4 == 0:
       count3 +=1
print("numbers divisible by 2",count1)
print("numbers divisible by 3",count2)
print("numbers divisible by 4",count3)
#zeroes are involved in counting the divisible numbers by 2,3,4
