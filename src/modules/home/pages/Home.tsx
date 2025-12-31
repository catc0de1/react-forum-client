import { useHomeController } from '../controllers/home.controller';

// mui
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function Home() {
  const { count, handleCount } = useHomeController();

  return (
    <Container maxWidth="sm">
      <Stack spacing={4} mt={8}>
        <Typography variant="h4" fontWeight="bold" textAlign="center">
          Vite + React + MUI
        </Typography>

        <Card elevation={6}>
          <CardContent>
            <Stack spacing={3} alignItems="center">
              <Typography variant="body1" color="text.secondary">
                Counter Dummy
              </Typography>

              <Typography variant="h3" color="primary">
                {count}
              </Typography>

              <Button
                variant="contained"
                size="large"
                onClick={handleCount}
              >
                Increment
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  );
}
