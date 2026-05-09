import {
  Button,
  Container,
  TextField,
  Typography,
} from "@mui/material";

function Register() {

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>

      <Typography variant="h4" gutterBottom>
        Register
      </Typography>

      <TextField
        fullWidth
        label="Name"
        margin="normal"
      />

      <TextField
        fullWidth
        label="Email"
        margin="normal"
      />

      <TextField
        fullWidth
        label="Password"
        type="password"
        margin="normal"
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
      >
        Register
      </Button>

    </Container>
  );
}

export default Register;