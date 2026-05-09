import { Card, CardContent, Typography } from "@mui/material";

function AnalyticsCard({ title, value }) {
  return (
    <Card sx={{ minWidth: 250 }}>
      <CardContent>
        <Typography variant="h6">{title}</Typography>

        <Typography variant="h4">
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default AnalyticsCard;