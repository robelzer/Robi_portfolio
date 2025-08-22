import React from 'react';
import {
    Box,
    Typography,
    Avatar,
    Paper,
    Container,
    Divider,
    Chip,
    Button,
    useTheme
} from '@mui/material';
import { Link } from 'react-router-dom';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';

export default function Profile() {
    const theme = useTheme();

    // Sample user data - replace with your actual data or fetch from API
    const user = {
        name: 'Robel Developer',
        title: ' Full Stack Developer  | Electrical and computer  Engineer',
        avatar: '/pulic/Robel1.jpg', // Replace with your image
        bio: 'Passionate about creating beautiful, responsive web applications with React and Material-UI. Specializing in modern JavaScript frameworks and UI/UX design principles.',
        location: 'Gondar, Ethiopia',
        email: 'robelzerihun01@gmail.com',
        phone: '(+251) 91-840-5048',
        skills: ['React', 'JavaScript', 'TypeScript', 'Material-UI', 'Node.js', 'CSS3'],
        education: 'BSc. in Electrical and  Computer Engineering -  University of Gondar and MSc in Communication Systems Engineering -Bahir Dar Univesity',
        experience: '1+ years of professional development experience',
        github: 'https://github.com/robelzer',
        linkedin: 'https://linkedin.com/in/robel-zerihun-siyum-730aa7240'
    };

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Paper elevation={4} sx={{
                background: 'linear-gradient(135deg, #2a3a5b 0%, #1a2a4a 100%)',
                color: '#fff',
                p: 4,
                borderRadius: 2,
                mb: 4
            }}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: 'center',
                    gap: 4
                }}>
                    <Avatar
                        src={user.avatar}
                        sx={{
                            width: 150,
                            height: 150,
                            border: '4px solid rgba(255, 255, 255, 0.2)'
                        }}
                    />
                    <Box>
                        <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
                            {user.name}
                        </Typography>
                        <Typography variant="h5" sx={{
                            color: theme.palette.primary.light,
                            mb: 2
                        }}>
                            {user.title}
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                            {user.bio}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                            <Chip
                                icon={<LocationOnIcon />}
                                label={user.location}
                                sx={{ color: '#fff' }}
                            />
                            <Chip
                                icon={<EmailIcon />}
                                label={user.email}
                                sx={{ color: '#fff' }}
                            />
                            <Chip
                                icon={<PhoneIcon />}
                                label={user.phone}
                                sx={{ color: '#fff' }}
                            />
                        </Box>
                    </Box>
                </Box>
            </Paper>

            <Paper elevation={4} sx={{
                background: 'linear-gradient(135deg, #2a3a5b 0%, #1a2a4a 100%)',
                color: '#fff',
                p: 4,
                borderRadius: 2,
                mb: 4
            }}>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                    Skills & Expertise
                </Typography>
                <Divider sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', mb: 3 }} />
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {user.skills.map((skill, index) => (
                        <Chip
                            key={index}
                            label={skill}
                            sx={{
                                backgroundColor: theme.palette.primary.dark,
                                color: '#fff'
                            }}
                        />
                    ))}
                </Box>
            </Paper>

            <Box sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                gap: 4,
                mb: 4
            }}>
                <Paper elevation={4} sx={{
                    background: 'linear-gradient(135deg, #2a3a5b 0%, #1a2a4a 100%)',
                    color: '#fff',
                    p: 4,
                    borderRadius: 2,
                    flex: 1
                }}>
                    <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                        <WorkIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                        Experience
                    </Typography>
                    <Divider sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', mb: 3 }} />
                    <Typography variant="body1">
                        {user.experience}
                    </Typography>
                </Paper>

                <Paper elevation={4} sx={{
                    background: 'linear-gradient(135deg, #2a3a5b 0%, #1a2a4a 100%)',
                    color: '#fff',
                    p: 4,
                    borderRadius: 2,
                    flex: 1
                }}>
                    <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                        <SchoolIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                        Education
                    </Typography>
                    <Divider sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', mb: 3 }} />
                    <Typography variant="body1">
                        {user.education}
                    </Typography>
                </Paper>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                <Button
                    variant="contained"
                    startIcon={<GitHubIcon />}
                    component="a"
                    href={user.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                        backgroundColor: '#333',
                        '&:hover': { backgroundColor: '#444' }
                    }}
                >
                    GitHub
                </Button>
                <Button
                    variant="contained"
                    startIcon={<LinkedInIcon />}
                    component="a"
                    href={user.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                        backgroundColor: '#0a66c2',
                        '&:hover': { backgroundColor: '#0a66c2' }
                    }}
                >
                    LinkedIn
                </Button>
                <Button
                    variant="outlined"
                    component={Link}
                    to="/contact"
                    sx={{
                        color: '#fff',
                        borderColor: '#fff',
                        '&:hover': { borderColor: theme.palette.primary.light }
                    }}
                >
                    Contact Me
                </Button>
            </Box>
        </Container>
    );
}