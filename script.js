$(document).ready(() => {
  // when the user clicks the button
  $("button").on("click", function () {
    // then fire off request to api
    // using new endpoint found on dogapi.dog/docs/api-v1
    fetch("https://dogapi.dog/api/v1/facts")
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `Cannot get dog fact. Status is: ${response.status}, ${response.statusText}`,
          );
        }
        console.log("API response", response);
        // parse JSON and then send to next promise
        return response.json();
      })
      .then((data) => {
        // Process and display the retrieved data
        console.log("parsed response", data);
        $("#dogFact").html(data.facts);
      })
      .catch((error) => {
        // Handle errors
        console.error("Error:", error);
        // let user know something went wrong
        $("#error").text("We ran into a problem. Please try again later.");
      });
  });
});
