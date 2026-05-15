import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

export default function ThirdCard() {
  return (
    <Card
      sx={{
        width: {
          xs: '100%',
          sm: 350,
          md: 400,
        },

        height: {
          xs: 260,
          sm: 280,
          md: 300,
        },
        borderRadius: '20px',
        overflow: 'hidden',
        position: 'relative',
        backgroundImage:
          "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
      }}
    >
      
      {/* Dark Overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2))',
        }}
      />

      {/* Content */}
      <CardContent
        sx={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          p: 4,
        }}
      >
        
        {/* Title */}
        <Typography
          variant="h5"
          sx={{
            color: '#ffffff',
            fontWeight: 'bold',
            mb: 1,
          }}
        >
          E-Governance Expertise
        </Typography>

        {/* Description */}
        <Typography
          variant="body1"
          sx={{
            color: '#d1d5db',
            lineHeight: 1.7,
            fontSize: '15px',
          }}
        >
          Secure and scalable digital governance solutions
          designed to streamline public services and operations.
        </Typography>

      </CardContent>
    </Card>
  );
}