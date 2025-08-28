import { Card, CardContent, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

interface JobCardProps {
  id: string;
  title: string;
  department: string;
  location: string;
  description: string;
  requirements?: string[];
  salary?: string;
  onApply?: (jobId: string) => void;
}

export default function JobCard({ id, title, department, location, description, requirements, salary, onApply }: JobCardProps) {
  const handleApplyClick = () => {
    if (onApply) {
      onApply(id);
    }
  };

  return (
    <Card sx={{ mb: 2, boxShadow: 3, '&:hover': { boxShadow: 6 } }}>
      <CardContent>
        <Typography variant="h5" sx={{ mb: 1, fontWeight: 'bold' }}>
          {title}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 1 }}>
          {department} • {location}
        </Typography>
        {salary && (
          <Typography variant="body2" color="primary" sx={{ mb: 2, fontWeight: 'medium' }}>
            {salary}
          </Typography>
        )}
        <Typography variant="body2" sx={{ mb: 2, lineHeight: 1.6 }}>
          {description.length > 150 ? `${description.slice(0, 150)}...` : description}
        </Typography>
        {requirements && requirements.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Requirements:
            </Typography>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              {requirements.slice(0, 3).map((req, index) => (
                <li key={index}>
                  <Typography variant="body2" color="text.secondary">
                    {req}
                  </Typography>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div style={{ display: 'flex', gap: 8 }}>
          <Button
            variant="contained"
            onClick={handleApplyClick}
            sx={{ mr: 1 }}
          >
            Apply Now
          </Button>
          <Button
            variant="outlined"
            component={Link}
            to={`/jobs/${id}`}
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
