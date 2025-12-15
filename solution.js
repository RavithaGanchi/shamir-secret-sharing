const fs = require('fs');

// Function to convert a number from any base to base 10
function decodeValue(base, value) {
    return parseInt(value, parseInt(base));
}

// Function to perform Lagrange interpolation and find constant term
function lagrangeInterpolation(points, k) {
    // We only need the constant term (coefficient at x=0)
    let constantTerm = 0;
    
    // Use only first k points for interpolation
    const selectedPoints = points.slice(0, k);
    
    for (let i = 0; i < selectedPoints.length; i++) {
        const [xi, yi] = selectedPoints[i];
        
        // Calculate Lagrange basis polynomial at x = 0
        let li = 1;
        
        for (let j = 0; j < selectedPoints.length; j++) {
            if (i !== j) {
                const [xj, _] = selectedPoints[j];
                li *= (0 - xj) / (xi - xj);
            }
        }
        
        constantTerm += yi * li;
    }
    
    return Math.round(constantTerm);
}

// Main function to process the JSON input
function findSecret(jsonInput) {
    const data = typeof jsonInput === 'string' ? JSON.parse(jsonInput) : jsonInput;
    
    const n = data.keys.n;
    const k = data.keys.k;
    
    console.log(`Number of roots (n): ${n}`);
    console.log(`Minimum roots required (k): ${k}`);
    console.log(`Polynomial degree (m): ${k - 1}`);
    console.log('');
    
    // Decode all points
    const points = [];
    
    for (let i = 1; i <= n; i++) {
        if (data[i.toString()]) {
            const base = data[i.toString()].base;
            const value = data[i.toString()].value;
            const x = i;
            const y = decodeValue(base, value);
            
            points.push([x, y]);
            console.log(`Point ${i}: x=${x}, y=${y} (decoded from base ${base})`);
        }
    }
    
    console.log('');
    
    // Find the constant term using Lagrange interpolation
    const secret = lagrangeInterpolation(points, k);
    
    console.log(`Secret (constant term c): ${secret}`);
    
    return secret;
}

// Read JSON from file or use command line argument
function main() {
    const args = process.argv.slice(2);
    
    if (args.length === 0) {
        console.log('Usage: node solution.js <input.json>');
        console.log('');
        console.log('Running with sample test case...');
        console.log('');
        
        // Sample test case
        const testCase1 = {
            "keys": {
                "n": 4,
                "k": 3
            },
            "1": {
                "base": "10",
                "value": "4"
            },
            "2": {
                "base": "2",
                "value": "111"
            },
            "3": {
                "base": "10",
                "value": "12"
            },
            "6": {
                "base": "4",
                "value": "213"
            }
        };
        
        console.log('=== Test Case 1 ===');
        findSecret(testCase1);
        
        console.log('\n=== Test Case 2 ===');
        const testCase2 = {
            "keys": {
                "n": 10,
                "k": 7
            },
            "1": {
                "base": "6",
                "value": "13444211440455345511"
            },
            "2": {
                "base": "15",
                "value": "aed7015a346d635"
            },
            "3": {
                "base": "15",
                "value": "6aeeb69631c227c"
            },
            "4": {
                "base": "16",
                "value": "e1b5e05623d881f"
            },
            "5": {
                "base": "8",
                "value": "316034514573652620673"
            },
            "6": {
                "base": "3",
                "value": "2122212201122002221120200210011020220200"
            },
            "7": {
                "base": "3",
                "value": "20120221122211000100210021102001201112121"
            },
            "8": {
                "base": "6",
                "value": "20220554335330240002224253"
            },
            "9": {
                "base": "12",
                "value": "45153788322a1255483"
            },
            "10": {
                "base": "7",
                "value": "1101613130313526312514143"
            }
        };
        
        findSecret(testCase2);
    } else {
        // Read from file
        const filename = args[0];
        const fileContent = fs.readFileSync(filename, 'utf8');
        const jsonData = JSON.parse(fileContent);
        
        findSecret(jsonData);
    }
}

// Run the program
main();