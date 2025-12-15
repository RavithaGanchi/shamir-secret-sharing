Shamir's Secret Sharing Solver

This program solves the Shamir's Secret Sharing problem by finding the constant term of a polynomial given points encoded in various number bases.

Problem Description

Given a JSON input containing:



n: Number of roots provided

k: Minimum number of roots required to solve (k = m + 1, where m is the polynomial degree)

Points with x-coordinates as keys and y-coordinates encoded in different bases



The program decodes the y-values and uses Lagrange interpolation to find the secret (constant term).

Setup

Prerequisites



Node.js installed on your system



Installation

No additional packages needed - uses only Node.js built-in modules.

Usage

Option 1: Run with provided test cases

bashnode solution.js

This will run both test cases and display the results.

Option 2: Run with custom JSON file

bashnode solution.js input.json

How It Works



Decode Values: Converts y-values from their respective bases to base 10

Lagrange Interpolation: Uses the first k points to calculate the polynomial's constant term

Output: Displays the secret (constant term)



Test Cases

Test Case 1



n = 4, k = 3

Points decoded from bases 10, 2, 10, 4

Secret: 3



Test Case 2



n = 10, k = 7

Points decoded from bases 6, 15, 15, 16, 8, 3, 3, 6, 12, 7

Secret: Calculated by the program



Mathematical Background

The program implements Shamir's Secret Sharing scheme where:



A polynomial of degree (k-1) passes through k points

The constant term (value at x=0) is the secret

Lagrange interpolation is used to find the polynomial



Files



solution.js - Main solver program

README.md - This file

input.json - (Optional) Custom test case input



Output Format

The program displays:



Number of roots (n)

Minimum roots required (k)

Polynomial degree (m = k - 1)

Decoded points (x, y coordinates)

Secret (constant term)



Author

Solution for Placements Assignment - Online

