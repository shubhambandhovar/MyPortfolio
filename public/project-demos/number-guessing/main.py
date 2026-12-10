from kivymd.app import MDApp
from kivymd.uix.label import MDLabel

class Main_App(MDApp):
    def build(self):
        return MDLabel(text="Welcome to the number guessing game",halign="center")
if __name__ == '__main__':
    Main_App().run()
import random

print("Welcome to the number guessing game!")

myName=input("Enter Your name: ")
print("\nWelcome, " + myName)
choice="yes"
score=0
while(True):
    if(choice=="no"):
        break
    upper=int(input("Enter lower bound: "))
    lower=int(input("Enter upper bound: "))
    guessesTaken = 0
    number = random.randint(upper,lower)
    while guessesTaken < 3:
        print("\nGuess your number:-") #There are four spaces in front of print.
        guess = input()
        guess = int(guess)

        guessesTaken = guessesTaken + 1

        if guess < number:
            print("\nHave one more try, Your guess is too low.") # There are eight space in front of print.
        elif guess > number:
            print("\nHave one more try, Your guess is too high.")
        else:
            break

    if guess == number:
        number = str(number)
        print("\nCongrat's",myName)
        score+=5

    else: 
        number = str(number)
        print("\nBetter Luck next time")        
    print("Your score is %d"%score)
    choice=input("Do you want to play again? yes/no :")
