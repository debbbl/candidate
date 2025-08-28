import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Card,
  CardContent,
  Box,
  Chip,
  LinearProgress,
  Alert,
  AlertTitle
} from "@mui/material";
import {
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  RadioButtonUnchecked as PendingIcon
} from "@mui/icons-material";
import api from "../api/supabase";

interface StatusItem {
  stage: string;
  date: string;
  status: 'completed' | 'in_progress' | 'pending';
  description?: string;
}

const StatusTracker = () => {
  const [status, setStatus] = useState<StatusItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await api.get("/status/1");
        setStatus(response.data);
      } catch (err) {
        setError("Failed to load application status");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, []);

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon color="success" />;
      case 'in_progress':
        return <ScheduleIcon color="warning" />;
      default:
        return <PendingIcon color="disabled" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in_progress':
        return 'warning';
      default:
        return 'default';
    }
  };

  const activeStep = status.findIndex(s => s.status === 'in_progress');
  const completedSteps = status.filter(s => s.status === 'completed').length;
  const progressPercentage = (completedSteps / status.length) * 100;

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <LinearProgress />
        <Typography sx={{ mt: 2 }}>Loading application status...</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error">
          <AlertTitle>Error</AlertTitle>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Application Status Tracker
      </Typography>
      
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
        Track the progress of your job application through our hiring process.
      </Typography>

      {/* Progress Overview */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Overall Progress
          </Typography>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              {completedSteps} of {status.length} steps completed ({Math.round(progressPercentage)}%)
            </Typography>
            <LinearProgress 
              variant="determinate" 
              value={progressPercentage} 
              sx={{ mt: 1, height: 8, borderRadius: 4 }}
            />
          </Box>
          <Typography variant="body2">
            {activeStep !== -1 
              ? `Current stage: ${status[activeStep]?.stage}`
              : completedSteps === status.length 
                ? "Application process completed!"
                : "Application process not yet started"
            }
          </Typography>
        </CardContent>
      </Card>

      {/* Detailed Status Stepper */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Detailed Timeline
          </Typography>
          
          <Stepper activeStep={activeStep} orientation="vertical">
            {status.map((step, index) => (
              <Step key={index} completed={step.status === 'completed'}>
                <StepLabel
                  icon={getStepIcon(step.status)}
                  sx={{
                    '& .MuiStepLabel-label': {
                      fontSize: '1.1rem',
                      fontWeight: step.status === 'in_progress' ? 'bold' : 'normal'
                    }
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography variant="body1">
                      {step.stage}
                    </Typography>
                    <Chip 
                      label={step.status.replace('_', ' ')} 
                      color={getStatusColor(step.status) as any}
                      size="small"
                    />
                  </Box>
                </StepLabel>
                <StepContent>
                  <Box sx={{ pb: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      Date: {step.date}
                    </Typography>
                    {step.description && (
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {step.description}
                      </Typography>
                    )}
                    {step.status === 'in_progress' && (
                      <Alert severity="info" sx={{ mt: 2 }}>
                        <AlertTitle>Current Stage</AlertTitle>
                        This stage is currently in progress. You will be notified when it's completed.
                      </Alert>
                    )}
                  </Box>
                </StepContent>
              </Step>
            ))}
          </Stepper>

          {completedSteps === status.length && (
            <Alert severity="success" sx={{ mt: 3 }}>
              <AlertTitle>Congratulations!</AlertTitle>
              You have successfully completed all stages of the application process!
            </Alert>
          )}
        </CardContent>
      </Card>
    </Container>
  );
};

export default StatusTracker;
