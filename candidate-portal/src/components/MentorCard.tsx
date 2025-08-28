import React from "react";
import { Card, CardContent, Avatar, Typography } from "@mui/material";

interface MentorCardProps {
  name: string;
  role: string;
  email: string;
}

const MentorCard: React.FC<MentorCardProps> = ({ name, role, email }) => {
  return (
    <Card sx={{ p: 2, borderRadius: 3, boxShadow: 2 }}>
      <CardContent>
        <Avatar sx={{ width: 60, height: 60, mb: 1 }}>{name[0]}</Avatar>
        <Typography variant="h6">{name}</Typography>
        <Typography color="textSecondary">{role}</Typography>
        <Typography variant="body2">{email}</Typography>
      </CardContent>
    </Card>
  );
};

export default MentorCard;
