import React, { useEffect, useState } from "react";
import { 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Box, 
  Avatar,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip
} from "@mui/material";
import { 
  Work as WorkIcon, 
  Timeline as TimelineIcon, 
  School as SchoolIcon,
  Chat as ChatIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Person as PersonIcon,
  ViewInAr as VirtualRealityIcon
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import api from "../api/supabase";

interface ActivityItem {
  id: number;
  action: string;
  date: string;
  status: string;
}

const Dashboard = () => {
  const [stats, setStats] = useState({
    applications: 0,
    interviews: 0,
    onboardingProgress: 0
  });
  const [recentActivity, setRecentActivity] = useState<ActivityItem[]>([]);

  useEffect(() => {
    // Mock data for dashboard
    setStats({
      applications: 3,
      interviews: 1,
      onboardingProgress: 75
    });
    
    setRecentActivity([
      { 
        id: 1, 
        action: "Applied to Frontend Developer position", 
        date: "2024-01-15",
        status: "completed"
      },
      { 
        id: 2, 
        action: "Completed Technical Interview", 
        date: "2024-01-22",
        status: "completed"
      },
      { 
        id: 3, 
        action: "Final Interview Scheduled", 
        date: "2024-01-25",
        status: "pending"
      }
    ]);
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Welcome Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome Back, John!
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Track your applications, prepare for interviews, and complete your onboarding journey.
        </Typography>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3, mb: 3 }}>
        {/* Stats Cards */}
        <Card sx={{ textAlign: 'center', p: 2 }}>
          <CardContent>
            <Avatar sx={{ bgcolor: 'primary.main', mx: 'auto', mb: 2 }}>
              <WorkIcon />
            </Avatar>
            <Typography variant="h4" component="div">
              {stats.applications}
            </Typography>
            <Typography color="text.secondary">
              Active Applications
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ textAlign: 'center', p: 2 }}>
          <CardContent>
            <Avatar sx={{ bgcolor: 'warning.main', mx: 'auto', mb: 2 }}>
              <TimelineIcon />
            </Avatar>
            <Typography variant="h4" component="div">
              {stats.interviews}
            </Typography>
            <Typography color="text.secondary">
              Upcoming Interviews
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ textAlign: 'center', p: 2 }}>
          <CardContent>
            <Avatar sx={{ bgcolor: 'success.main', mx: 'auto', mb: 2 }}>
              <SchoolIcon />
            </Avatar>
            <Typography variant="h4" component="div">
              {stats.onboardingProgress}%
            </Typography>
            <Typography color="text.secondary">
              Onboarding Progress
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ textAlign: 'center', p: 2 }}>
          <CardContent>
            <Avatar sx={{ bgcolor: 'info.main', mx: 'auto', mb: 2 }}>
              <ChatIcon />
            </Avatar>
            <Typography variant="h4" component="div">
              24/7
            </Typography>
            <Typography color="text.secondary">
              HR Assistant
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3, mb: 3 }}>
        {/* Quick Actions */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Quick Actions
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
            <Button
              component={Link}
              to="/jobs"
              variant="outlined"
              fullWidth
              startIcon={<WorkIcon />}
            >
              Browse Jobs
            </Button>
            <Button
              component={Link}
              to="/status"
              variant="outlined"
              fullWidth
              startIcon={<TimelineIcon />}
            >
              Check Status
            </Button>
            <Button
              component={Link}
              to="/onboarding"
              variant="outlined"
              fullWidth
              startIcon={<SchoolIcon />}
            >
              Continue Onboarding
            </Button>
            <Button
              component={Link}
              to="/virtual-tour"
              variant="outlined"
              fullWidth
              startIcon={<VirtualRealityIcon />}
            >
              Virtual Office Tour
            </Button>
            <Box sx={{ gridColumn: 'span 2' }}>
              <Button
                component={Link}
                to="/chatbot"
                variant="outlined"
                fullWidth
                startIcon={<ChatIcon />}
              >
                Ask HR Assistant
              </Button>
            </Box>
          </Box>
        </Card>

        {/* Recent Activity */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Recent Activity
          </Typography>
          <List>
            {recentActivity.map((activity) => (
              <ListItem key={activity.id} sx={{ px: 0 }}>
                <ListItemIcon>
                  {activity.status === 'completed' ? (
                    <CheckCircleIcon color="success" />
                  ) : (
                    <ScheduleIcon color="warning" />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={activity.action}
                  secondary={activity.date}
                />
                <Chip 
                  label={activity.status} 
                  color={activity.status === 'completed' ? 'success' : 'warning'}
                  size="small"
                />
              </ListItem>
            ))}
          </List>
        </Card>
      </Box>

      {/* Onboarding Progress */}
      <Card sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Onboarding Progress
        </Typography>
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary">
            {stats.onboardingProgress}% Complete
          </Typography>
          <LinearProgress 
            variant="determinate" 
            value={stats.onboardingProgress} 
            sx={{ mt: 1, height: 8, borderRadius: 4 }}
          />
        </Box>
        <Typography variant="body2">
          You're doing great! Complete your final assessment to finish onboarding.
        </Typography>
        <Button
          component={Link}
          to="/onboarding"
          variant="contained"
          sx={{ mt: 2 }}
        >
          Continue Onboarding
        </Button>
      </Card>
    </Container>
  );
};

export default Dashboard;
