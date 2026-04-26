import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  const INIT_URL =
    "https://images.pexels.com/photos/814449/pexels-photo-814449.jpeg";
  const HOT_URL =
    "https://images.pexels.com/photos/434442/pexels-photo-434442.jpeg";
  const COLD_URL =
    "https://images.pexels.com/photos/259698/pexels-photo-259698.jpeg";
  const RAIN_URL =
    "https://images.pexels.com/photos/722149/pexels-photo-722149.jpeg";
  return (
    <div className="InfoBox">
      <div className="CardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={
              info.humidity > 80
                ? RAIN_URL
                : info.temp > 15
                  ? HOT_URL
                  : COLD_URL
            }
            // title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component={"span"}
            >
              <div>Temperature = {info.temp}</div>
              <div>Humidity = {info.humidity}</div>
              <div>Feels Like = {info.feelsLike}</div>
              <div>Min = {info.tempMin}</div>
              <div>Max = {info.tempMax}</div>
              <div>Weather = {info.weather}</div>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
