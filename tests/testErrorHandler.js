const response = await fetch("http://localhost:3000/test-error");

if (response.status === 500 ) {
    console.log("PASS: HTTP status 500")
} else {
    console.log(`FAIL: Expected 500, received ${response.status}`)
}

const data = await response.json()

if (data.error === "Internal server error") {
    console.log("PASS: error Internal server error")
} else {
    console.log(`FAIL: Expencted "Internal server error", received ${data.error}`)
}

if (!("stack" in data)){
    console.log("PASS: no stack trace in response")
} else {
    console.log("FAIL, stack trace in response")
}