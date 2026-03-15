-- Write all sql commands here, write comments for all of them too
#Qa)
#to create and use database
CREATE DATABASE temperature_1;
USE temperature_1;

#Qb)
#then i imported the minimum.csv and maximum.csv in the form of tables by right clicking the tables in the database and selecting import data from wizard then pasting the url of csv files now tables are created

#Qc)
#queries for the insights

#date with highest maximum temp with station 
select Date,Temperature,Station from maximum order by Temperature desc limit 1;

#least Frequently Recorded max Temperature Station
select Station , count(*) as frequency from maximum group by Station order by frequency asc limit 1;

#Count How Many Times Each Station Had the Maximum Temperature
select Station ,count(*) as frequency from maximum group by Station order by frequency desc;

#Find Years When the Maximum Temperature Was Above 47°C
select Date , Station from maximum where Temperature >47;

#date with the Lowest Minimum Temperature
select Date,Temperature,Station from minimum order by Temperature asc limit 1
