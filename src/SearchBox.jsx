import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";

export default function SearchBox() {
  const [city, setCity] = useState("");
  const [error, setError] = useState(false);

  const handleChange = (evt) => {
    setCity(evt.target.value);
    if (evt.target.value.trim() !== "") {
      setError(false);
    }
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    if (city.trim() === "") {
      setError(true);
      return;
    }
    console.log(city);
    setCity("");
  };

  return (
    <div className="SearchBox">
      <h3>Search for the weather</h3>
      <form onSubmit={handleSubmit} noValidate>
        <TextField
          id="city"
          label="City Name"
          variant="outlined" /* Fixed spelling typo 'varient' -> 'variant' */
          required
          error={error}
          helperText={error ? "City name cannot be empty" : ""}
          value={city}
          onChange={handleChange}
          inputProps={{
            "aria-label": "City Name",
            "aria-invalid": error,
          }}
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
      </form>
    </div>
  );
}
