import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Box,
  Chip,
  Alert,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tooltip,
  Paper
} from "@mui/material";
import {
  ViewInAr as VRIcon,
  ThreeSixty as ThreeSixtyIcon,
  PlayArrow as PlayIcon,
  Info as InfoIcon,
  Close as CloseIcon,
  AccessTime as TimeIcon,
  Visibility as VisibilityIcon
} from "@mui/icons-material";
import api from "../api/supabase";

interface TourLocation {
  id: string;
  name: string;
  description: string;
  image_url: string;
  hotspots: Array<{
    x: number;
    y: number;
    info: string;
  }>;
}

interface VirtualTourData {
  tour_id: string;
  title: string;
  description: string;
  locations: TourLocation[];
  features: string[];
  duration_minutes: number;
  is_available: boolean;
}

const VirtualTour = () => {
  const [tourData, setTourData] = useState<VirtualTourData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState<TourLocation | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentLocationIndex, setCurrentLocationIndex] = useState(0);

  useEffect(() => {
    const fetchTourData = async () => {
      try {
        const response = await api.get("/virtual-tour");
        setTourData(response.data);
      } catch (error) {
        console.error("Failed to fetch virtual tour data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTourData();
  }, []);

  const handleLocationClick = (location: TourLocation, index: number) => {
    setSelectedLocation(location);
    setCurrentLocationIndex(index);
    setDialogOpen(true);
  };

  const handleNext = () => {
    if (tourData && currentLocationIndex < tourData.locations.length - 1) {
      const nextIndex = currentLocationIndex + 1;
      setSelectedLocation(tourData.locations[nextIndex]);
      setCurrentLocationIndex(nextIndex);
    }
  };

  const handlePrevious = () => {
    if (currentLocationIndex > 0) {
      const prevIndex = currentLocationIndex - 1;
      setSelectedLocation(tourData!.locations[prevIndex]);
      setCurrentLocationIndex(prevIndex);
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedLocation(null);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <LinearProgress />
        <Typography sx={{ mt: 2 }}>Loading virtual tour...</Typography>
      </Container>
    );
  }

  if (!tourData || !tourData.is_available) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="info">
          Virtual tour is currently unavailable. Please check back later.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
          <VRIcon fontSize="large" color="primary" />
          {tourData.title}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
          {tourData.description}
        </Typography>
        
        {/* Tour Info */}
        <Paper elevation={2} sx={{ p: 3, mb: 4, display: 'inline-block' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TimeIcon color="primary" />
              <Typography variant="body2">
                {tourData.duration_minutes} minutes
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <VisibilityIcon color="primary" />
              <Typography variant="body2">
                {tourData.locations.length} locations
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ThreeSixtyIcon color="primary" />
              <Typography variant="body2">
                Interactive experience
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Box>

      {/* Features */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Tour Features
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {tourData.features.map((feature, index) => (
              <Chip
                key={index}
                label={feature}
                variant="outlined"
                color="primary"
                icon={<InfoIcon />}
              />
            ))}
          </Box>
        </CardContent>
      </Card>

      {/* Locations Grid */}
      <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 3 }}>
        Explore Our Office
      </Typography>
      
      <Grid container spacing={3}>
        {tourData.locations.map((location, index) => (
          <Grid key={location.id} item xs={12} sm={6} md={4}>
            <Card 
              sx={{ 
                height: '100%',
                cursor: 'pointer',
                transition: 'transform 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 6
                }
              }}
              onClick={() => handleLocationClick(location, index)}
            >
              <CardMedia
                component="div"
                sx={{
                  height: 200,
                  background: `linear-gradient(45deg, #f0f0f0 30%, #e0e0e0 90%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}
              >
                <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>
                  <VRIcon sx={{ fontSize: 60, mb: 1 }} />
                  <Typography variant="caption" display="block">
                    {location.image_url}
                  </Typography>
                </Box>
                <IconButton
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: 'primary.main',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'primary.dark',
                    },
                  }}
                >
                  <PlayIcon />
                </IconButton>
              </CardMedia>
              <CardContent>
                <Typography gutterBottom variant="h6" component="div">
                  {location.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {location.description}
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Chip 
                    label={`${location.hotspots.length} hotspots`} 
                    size="small" 
                    color="primary" 
                    variant="outlined"
                  />
                  <Button 
                    size="small" 
                    startIcon={<PlayIcon />}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLocationClick(location, index);
                    }}
                  >
                    Explore
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Virtual Tour Dialog */}
      <Dialog 
        open={dialogOpen} 
        onClose={handleCloseDialog}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">
            {selectedLocation?.name}
          </Typography>
          <IconButton onClick={handleCloseDialog}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {selectedLocation && (
            <Box>
              {/* Virtual Tour Viewer */}
              <Box
                sx={{
                  height: 400,
                  background: `linear-gradient(45deg, #f0f0f0 30%, #e0e0e0 90%)`,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 3,
                  position: 'relative'
                }}
              >
                <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>
                  <ThreeSixtyIcon sx={{ fontSize: 80, mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    Virtual Tour Viewer
                  </Typography>
                  <Typography variant="body2">
                    {selectedLocation.description}
                  </Typography>
                  <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    Image: {selectedLocation.image_url}
                  </Typography>
                </Box>
                
                {/* Hotspot indicators */}
                {selectedLocation.hotspots.map((hotspot, index) => (
                  <Tooltip key={index} title={hotspot.info}>
                    <IconButton
                      sx={{
                        position: 'absolute',
                        left: `${hotspot.x}%`,
                        top: `${hotspot.y}%`,
                        backgroundColor: 'primary.main',
                        color: 'white',
                        width: 30,
                        height: 30,
                        '&:hover': {
                          backgroundColor: 'primary.dark',
                        },
                      }}
                    >
                      <InfoIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                ))}
              </Box>

              {/* Location Info */}
              <Typography variant="body1" paragraph>
                {selectedLocation.description}
              </Typography>
              
              {/* Hotspots List */}
              <Typography variant="h6" gutterBottom>
                Points of Interest
              </Typography>
              <Box sx={{ mb: 2 }}>
                {selectedLocation.hotspots.map((hotspot, index) => (
                  <Chip
                    key={index}
                    label={hotspot.info}
                    variant="outlined"
                    sx={{ mr: 1, mb: 1 }}
                    icon={<InfoIcon />}
                  />
                ))}
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'space-between', p: 3 }}>
          <Button 
            onClick={handlePrevious} 
            disabled={currentLocationIndex === 0}
            variant="outlined"
          >
            Previous Location
          </Button>
          <Typography variant="body2" color="text.secondary">
            {currentLocationIndex + 1} of {tourData.locations.length}
          </Typography>
          <Button 
            onClick={handleNext} 
            disabled={currentLocationIndex === tourData.locations.length - 1}
            variant="outlined"
          >
            Next Location
          </Button>
        </DialogActions>
      </Dialog>

      {/* Call to Action */}
      <Box sx={{ textAlign: 'center', mt: 6, p: 4, bgcolor: 'primary.light', borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom>
          Ready to Experience Our Workplace?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Schedule an in-person visit to see our office firsthand and meet the team!
        </Typography>
        <Button variant="contained" size="large">
          Schedule Office Visit
        </Button>
      </Box>
    </Container>
  );
};

export default VirtualTour;
