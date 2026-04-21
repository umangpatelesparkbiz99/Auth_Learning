
# Authentication and Authorization With Captcha

In this Assignment we have to implement Multiple task in one Like 

**1.**  First we have to create a signUp Page with Login Page with captcha integrated,
        Main purpose of captcha is just slow down the user with sigUp and login Page So no one can inject the DDOS attack to our system and make our server unavalible 
            - for captcha I'm using **SVG-CAPTCHA** Pakage
            - captcha Generation is one Service for this pakage So we can use this service multiple time when we need it 
            - I'm going to user API calling for Captcha generation For that I'm using fetch also first we validate the captch and then we hit to the server/DB
            - for Login/Sign Up I'm using *jwt* token with **cookies/Session**
            - for verification I'm going to implement **Mysql2** pakage for connection to data base and there I will cheack for if userId/Email is already present in my system or not
            - Also all fields will be Validated(**js**) by user Side and also in server side(**zod Pakage**) 
            - At login time we also provide a function like remember me button by cliking this button user can login to system around 14 day and then after they have to logback into system.
            - If user is new So they have to first go with signup page and there if all data/information is correct user will send to the login page now same for here if all information correct and match with database information we can let this user in to dashboard (we have to also assign a role base system so if Admin is successfully logging it redirect to admin dashboard)
              
**2.**  Other Majour thing to Address here is if user is not have remembere there password they have 
        go through forget password page 
        Now for forget password we render a new page which ask for email for reset password 
            In email scenario there are also a two situation **one** if user remember there email and **other one** they also forget there email 
            Now for first 
                1.  if they remember email then they can get *OTP* on Email and after that typing OTP if it's true we redirect then to change password page 
                    - In passsword change page they have to choose new password current system password is not aplicable to reEnter by user if they do so we simpley just pop then something like "You can't take new password as same like old/privous password"
                    - we also add field for new password and Re-Enter New password (also validating them and also compare both password to each other) 
                2. If they don't remember email we just add helpline desk and redirect user.


**3.**  Because we add role base login so we also have to include Admin panal and admin have access 
    like
        - How many user in system 
        - There last login 
        - There last Password change data/Time 
        - They are active or not 
        - If admin want to send email to user about changing password admin can directly mail to user about Password change 
        - Or admin dirctly can change the password of any user

**4.**  For sceleble system we have to design our database architecture in reliable managers so at trafic time we can reliae in Database 
    we have to implement how much and who have access our databases 


Package use list 
- mysql2, express, ejs
- svg-captcha, jwt, cookie-parse
- zod, accesscontrol