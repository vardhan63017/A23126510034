const axios = require("axios");

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJraW5qYW5naXNoYW5tdWtoYXZhcmRoYW4uMjMuY3NlQGFuaXRzLmVkdS5pbiIsImV4cCI6MTc4MjIwMjc4NSwiaWF0IjoxNzgyMjAxODg1LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYTBkNTA5ZjAtNjY1ZS00Y2I0LWEzMDEtYzE4YTEyMjFjNmYyIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoia2luamFuZ2kgc2hhbm11a2hhIHZhcmRoYW4iLCJzdWIiOiJjNzBjNzIwMS1hNWUzLTRhYjEtYWRjOC1iMjI1YzUxZjk0MTAifSwiZW1haWwiOiJraW5qYW5naXNoYW5tdWtoYXZhcmRoYW4uMjMuY3NlQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJraW5qYW5naSBzaGFubXVraGEgdmFyZGhhbiIsInJvbGxObyI6ImEyMzEyNjUxMDAzNCIsImFjY2Vzc0NvZGUiOiJNVHF4YXIiLCJjbGllbnRJRCI6ImM3MGM3MjAxLWE1ZTMtNGFiMS1hZGM4LWIyMjVjNTFmOTQxMCIsImNsaWVudFNlY3JldCI6Im5QS1lrY3NZVHJWZXdzR1EifQ._5clB3kbNQufHb0ZCUjle0Z-fjjB3UKE15JuUX0JW6U";

async function getDepots() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/depots",
      {
        headers: {
          Authorization: token,
        },
      },
    );

    console.log("Depots fetched");
    return response.data;
  } catch (err) {
    console.log("DEPOTS ERROR");
    console.log(err.response?.data);
    throw err;
  }
}

async function getVehicles() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/vehicles",
      {
        headers: {
          Authorization: token,
        },
      },
    );

    console.log("Vehicles fetched");
    return response.data;
  } catch (err) {
    console.log("VEHICLES ERROR");
    console.log(err.response?.data);
    throw err;
  }
}

module.exports = {
  getDepots,
  getVehicles,
};
