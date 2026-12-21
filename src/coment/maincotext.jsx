import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Prayer from "./Prayer.jsx";
import Stack from "@mui/material/Stack";

import * as React from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

import { useState, useEffect } from "react";
import axios from "axios";

import moment from "moment-timezone";




import fajr from "../images/الفجر.png";
import dhuhr from "../images/الظهر.png";
import asr from "../images/العصر.png";
import maghrib from "../images/المغرب.png";
import isha from "../images/العشاء.png";



const Item = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));
/////////////////
export default function BasicButtons() {
  const [timings, setTimings] = useState();
  const [city, setCity] = useState("قابس");
  const [country, setCountry] = useState("Gabes");
  const [Timer, setTimer] = useState(10);

  const getTimings = async () => {
    const response = await axios.get(
      `https://api.aladhan.com/v1/timingsByCity?country=TN&city=${country}`,
    );

    setTimings(response.data.data.timings);
  };

  useEffect(() => {
    getTimings();
    console.log(country);
  }, [country]);

  useEffect(() => {
    let intravel = setInterval(() => {
      setTimer((t) => {
        return t - 1;
      });
    }, 1000);
    return () => {
      clearInterval(intravel);
    };
  }, []);

  ///////////////////

  const toSeconds = (m) => m.hours() * 3600 + m.minutes() * 60 + m.seconds();

  const momemtNow = moment();
  const nowSeconds = toSeconds(momemtNow);

  const prayerfajr = moment(timings?.Fajr, "HH:mm");
  const prayerdhuhr = moment(timings?.Dhuhr, "HH:mm");
  const prayerasr = moment(timings?.Asr, "HH:mm");
  const prayermaghrib = moment(timings?.Maghrib, "HH:mm");
  const prayerisha = moment(timings?.Isha, "HH:mm");

  const fajrSeconds = toSeconds(prayerfajr);
  const dhuhrSeconds = toSeconds(prayerdhuhr);
  const asrSeconds = toSeconds(prayerasr);
  const maghribSeconds = toSeconds(prayermaghrib);
  const ishaSeconds = toSeconds(prayerisha);

  const pad = (n) => String(n).padStart(2, "0");

  const secondsToTime = (total) => {
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    return pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
  };

  let nextPrayer = null;
  let calc = null;
  let remaining = "";

  if (momemtNow.isAfter(prayerfajr) && momemtNow.isBefore(prayerdhuhr)) {
    nextPrayer = "الظهر";
    calc = dhuhrSeconds - nowSeconds;
  } else if (momemtNow.isAfter(prayerdhuhr) && momemtNow.isBefore(prayerasr)) {
    nextPrayer = "العصر";
    calc = asrSeconds - nowSeconds;
  } else if (
    momemtNow.isAfter(prayerasr) &&
    momemtNow.isBefore(prayermaghrib)
  ) {
    nextPrayer = "المغرب";
    calc = maghribSeconds - nowSeconds;
  } else if (
    momemtNow.isAfter(prayermaghrib) &&
    momemtNow.isBefore(prayerisha)
  ) {
    nextPrayer = "العشاء";
    calc = ishaSeconds - nowSeconds;
  } else {
    // بعد العشاء أو قبل الفجر
    nextPrayer = "الفجر";
    calc =
      nowSeconds < fajrSeconds
        ? fajrSeconds - nowSeconds // قبل الفجر في نفس اليوم
        : fajrSeconds + 86400 - nowSeconds; // بعد العشاء: فجر الغد
  }

  if (calc !== null) {
    remaining = secondsToTime(calc);
  }
  //const ishamoment = moment(isha, "HH:mm");

  //console.log(momemtNow.isBefore(ishamoment))

  const handleChange = (event) => {
    setCity(
      event.target.value === "Gabes"
        ? "قابس"
        : event.target.value === "Monastir"
          ? "المنستير"
          : event.target.value === "Sousse"
            ? "سوسة"
            : event.target.value === "Bizerte"
              ? "بنزرت"
              : event.target.value === "Sfax"
                ? "صفاقس"
                : "",
    );
    setCountry(event.target.value);
  };
  return (
    <div style={{ width: "100%" }}>
      {/* الجزء العلوي */}
      <Box
        sx={{
          paddingTop: "20px",
          maxWidth: "500px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "16px",
          paddingRight: "16px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "30px",
            width: "100%",
          }}
        >
          <div
            style={{
              width: "50%",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              left: "70px",
            }}
          >
            <div
              style={{
                color: "#0B132B",
                position: "absolute",
                top: "-40px",
                left: "100px",
                fontSize: "30px",
              }}
            >
              {city}
            </div>
            <div
              style={{
                color: "#131B2B",
                flexGrow: "2",
                fontSize: "40px",
                backgroundColor: "rgba(0, 0, 0, 0.15)",
                padding: "8px 10px",
              }}
            >
              {moment().format("HH:mm:ss")}
            </div>
          </div>
          <div
            style={{
              backgroundColor: "white",
              boxShadow: "1px 1px 5px #000000",
              height: "60px",
              width: "2px",
              marginTop: "-10px",
            }}
          ></div>
          <div
            style={{
              width: "50%",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              right: "90px",
            }}
          >
            <div
              style={{
                color: "#0B132B",
                position: "absolute",
                top: "-40px",
                right: "50px",
                fontSize: "20px",
              }}
            >
              متبقي على صلاة {nextPrayer}
            </div>
            <div
              style={{
                color: "#131B2B",
                flexGrow: "2",
                fontSize: "40px",
                backgroundColor: "rgba(0, 0, 0, 0.15)",
                padding: "8px 10px",
              }}
            >
              {remaining}
            </div>
          </div>
        </div>
      </Box>

      {/*////////////////////////////*/}
      <Stack
        direction="row"
        style={{
          marginTop: "50px",
          maxWidth: "400px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginRight: "300px",
        }}
      >
<Stack
  direction="row"
  style={{
    marginTop: "20px",
    display: "flex",
    justifyContent: "space-evenly",
    alignItems: "center",
    flexWrap: "wrap",
    width: "100%",
  }}
>
  <Prayer img={fajr} name="الفجر" time={timings?.Fajr} />
  <Prayer img={dhuhr} name="الظهر" time={timings?.Dhuhr} />
  <Prayer img={asr} name="العصر" time={timings?.Asr} />
  <Prayer img={maghrib} name="المغرب" time={timings?.Maghrib} />
  <Prayer img={isha} name="العشاء" time={timings?.Isha} />
</Stack>

        {/*////////////////////////////*/}
      </Stack>

      <FormControl
        id="demo-simple-select"
        sx={{
          width: 200,
          position: "absolute",
          top: "84%",
          right: "41%",
          border: "2px solid #1a5a93",
          borderRadius: "7px",
        }}
      >
        <InputLabel id="demo-simple-select-label">المدنية</InputLabel>
        <Select
          style={{
            color: "white",
            textShadow: "1px 2px 5px black",
            fontSize: "25px",
            fontWeight: "bold",
          }}
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={country}
          label="المدنية"
          onChange={handleChange}
        >
          <MenuItem
            style={{
              color: "black",
              textShadow: "0px 2px 5px black",
              fontSize: "25px",
            }}
            value={"Gabes"}
          >
            قابس{" "}
          </MenuItem>
          <MenuItem
            style={{
              color: "black",
              textShadow: "0px 2px 5px black",
              fontSize: "25px",
            }}
            value={"Monastir"}
          >
            المنستير
          </MenuItem>
          <MenuItem
            style={{
              color: "black",
              textShadow: "0px 2px 5px black",
              fontSize: "25px",
            }}
            value={"Sousse"}
          >
            سوسة
          </MenuItem>
          <MenuItem
            style={{
              color: "black",
              textShadow: "0px 2px 5px black",
              fontSize: "25px",
            }}
            value={"Bizerte"}
          >
            بنزرت
          </MenuItem>
          <MenuItem
            style={{
              color: "black",
              textShadow: "0px 2px 5px black",
              fontSize: "25px",
            }}
            value={"Sfax"}
          >
            صفاقس
          </MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}