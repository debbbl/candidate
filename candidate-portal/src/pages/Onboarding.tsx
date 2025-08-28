import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stepper,
  Step,
  StepLabel,
  Alert,
  LinearProgress,
  Chip,
  Avatar
} from "@mui/material";
import {
  CheckCircle as CheckCircleIcon,
  PlayCircle as PlayCircleIcon,
  Lock as LockIcon,
  Person as PersonIcon,
  School as SchoolIcon,
  Assignment as AssignmentIcon,
  VideoLibrary as VideoIcon
} from "@mui/icons-material";
import api from "../api/supabase";
import ProgressBar from "../components/ProgressBar";
import MentorCard from "../components/MentorCard";

interface OnboardingData {
  progress: number;
  completed_steps: string[];
  remaining_steps: string[];
}

interface Mentor {
  name: string;
  role: string;
  email: string;
  expertise: string[];
}

const Onboarding = () => {
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    progress: 0,
    completed_steps: [],
    remaining_steps: []
  });
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(true);

  const onboardingSteps = [
    { 
      id: 1, 
      title: "Profile Setup", 
      description: "Complete your personal and professional profile",
      icon: <PersonIcon />,
      estimated_time: "15 minutes"
    },
    { 
      id: 2, 
      title: "Document Upload", 
      description: "Upload required documents (ID, contracts, etc.)",
      icon: <AssignmentIcon />,
      estimated_time: "10 minutes"
    },
    { 
      id: 3, 
      title: "Training Videos", 
      description: "Watch mandatory training and orientation videos",
      icon: <VideoIcon />,
      estimated_time: "45 minutes"
    },
    { 
      id: 4, 
      title: "Final Assessment", 
      description: "Complete the onboarding assessment quiz",
      icon: <SchoolIcon />,
      estimated_time: "20 minutes"
    }
  ];

  useEffect(() => {
    const fetchOnboardingData = async () => {
      try {
        const [onboardingRes, mentorsRes] = await Promise.all([
          api.get("/onboarding/1"),
          api.get("/mentors")
        ]);
        
        setOnboardingData(onboardingRes.data);
        setMentors(mentorsRes.data);
      } catch (error) {
        console.error("Failed to fetch onboarding data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOnboardingData();
  }, []);

  const getStepStatus = (stepTitle: string) => {
    if (onboardingData.completed_steps.includes(stepTitle)) {
      return 'completed';
    } else if (onboardingData.remaining_steps.includes(stepTitle)) {
      return 'available';
    } else {
      return 'locked';
    }
  };

  const getStepIcon = (status: string, defaultIcon: React.ReactNode) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon color="success" />;
      case 'available':
        return <PlayCircleIcon color="primary" />;
      case 'locked':
        return <LockIcon color="disabled" />;
      default:
        return defaultIcon;
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <LinearProgress />
        <Typography sx={{ mt: 2 }}>Loading onboarding information...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Welcome to Your Onboarding Journey
      </Typography>
      
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
        Complete the following steps to get started with your new role.
      </Typography>

      {/* Progress Overview */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Overall Progress
          </Typography>
          <ProgressBar progress={onboardingData.progress} />
          <Box sx={{ mt: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Chip 
              label={`${onboardingData.completed_steps.length} Completed`} 
              color="success" 
              variant="outlined"
            />
            <Chip 
              label={`${onboardingData.remaining_steps.length} Remaining`} 
              color="warning" 
              variant="outlined"
            />
          </Box>
          {onboardingData.progress === 100 && (
            <Alert severity="success" sx={{ mt: 2 }}>
              🎉 Congratulations! You've completed your onboarding process!
            </Alert>
          )}
        </CardContent>
      </Card>

      <Grid container spacing={4}>
        {/* Onboarding Steps */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Onboarding Steps
              </Typography>
              
              <List>
                {onboardingSteps.map((step) => {
                  const status = getStepStatus(step.title);
                  const isCompleted = status === 'completed';
                  const isAvailable = status === 'available';
                  
                  return (
                    <ListItem
                      key={step.id}
                      sx={{
                        border: '1px solid #e0e0e0',
                        borderRadius: 2,
                        mb: 2,
                        bgcolor: isCompleted ? 'success.light' : isAvailable ? 'primary.light' : 'grey.50',
                        opacity: status === 'locked' ? 0.6 : 1
                      }}
                    >
                      <ListItemIcon>
                        {getStepIcon(status, step.icon)}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Typography variant="h6">
                              {step.title}
                            </Typography>
                            <Chip 
                              label={status === 'completed' ? 'Completed' : status === 'available' ? 'Available' : 'Locked'}
                              color={status === 'completed' ? 'success' : status === 'available' ? 'primary' : 'default'}
                              size="small"
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" sx={{ mt: 1 }}>
                              {step.description}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Estimated time: {step.estimated_time}
                            </Typography>
                          </Box>
                        }
                      />
                      {isAvailable && (
                        <Button
                          variant="contained"
                          size="small"
                          sx={{ ml: 2 }}
                        >
                          Start
                        </Button>
                      )}
                      {isCompleted && (
                        <Button
                          variant="outlined"
                          size="small"
                          sx={{ ml: 2 }}
                        >
                          Review
                        </Button>
                      )}
                    </ListItem>
                  );
                })}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Mentors & Support */}
        <Grid item xs={12} md={4}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Mentors */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Your Mentors
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Get guidance and support from experienced team members.
                </Typography>
                {mentors.map((mentor, index) => (
                  <Box key={index} sx={{ mb: index < mentors.length - 1 ? 2 : 0 }}>
                    <MentorCard {...mentor} />
                  </Box>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Need Help?
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Button variant="outlined" fullWidth>
                    Download Employee Handbook
                  </Button>
                  <Button variant="outlined" fullWidth>
                    Contact HR
                  </Button>
                  <Button variant="outlined" fullWidth>
                    Schedule IT Setup
                  </Button>
                  <Button variant="outlined" fullWidth>
                    Access Training Portal
                  </Button>
                </Box>
              </CardContent>
            </Card>

            {/* Progress Tips */}
            <Alert severity="info">
              <Typography variant="body2">
                <strong>Pro Tip:</strong> Complete your onboarding within the first week to ensure a smooth start to your new role!
              </Typography>
            </Alert>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Onboarding;
