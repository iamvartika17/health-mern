const axios = require("axios");

async function geocodeAddress(address) {
  const token = process.env.MAPBOX_TOKEN;

  const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
    address
  )}.json?access_token=${token}&limit=1`;

  const res = await axios.get(url);

  if (!res.data.features || res.data.features.length === 0) {
    throw new Error("Unable to find location. Please enter valid address.");
  }

  const feature = res.data.features[0];

  return {
    placeName: feature.place_name,
    coordinates: feature.center, // [lng, lat]
  };
}

module.exports = geocodeAddress;
