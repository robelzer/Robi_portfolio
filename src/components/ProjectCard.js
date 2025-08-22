import React from 'react';
import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    Chip,
    Box,
    Grow,
    Tooltip,
    keyframes,
} from '@mui/material';
import StarBorderIcon from '@mui/icons-material/StarBorder';

// Custom animations
const floatAnimation = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const gradientBackground = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const ProjectCard = ({ project, theme, isMobile, index }) => {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <Grow
            in={true}
            timeout={index * 200}
            style={{ transformOrigin: '0 0 0' }}
        >
            <Card
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: `${theme.shape.borderRadius * 3}px`,
                    boxShadow: theme.shadows[4],
                    '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: theme.shadows[12],
                        '&:before': {
                            opacity: 1
                        }
                    },
                    '&:before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `linear-gradient(135deg, 
                            ${theme.palette.primary.main} 0%, 
                            ${theme.palette.secondary.main} 100%)`,
                        opacity: 0,
                        transition: 'opacity 0.4s ease',
                        zIndex: 0
                    }
                }}
            >
                {/* Glow effect overlay */}
                <Box sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: `linear-gradient(90deg, 
                        ${theme.palette.primary.main}, 
                        ${theme.palette.secondary.main})`,
                    animation: `${gradientBackground} 6s ease infinite`,
                    backgroundSize: '200% 200%',
                    zIndex: 1
                }} />

                {project.image && (
                    <CardMedia
                        component="img"
                        height={isMobile ? "200" : "300"}
                        image={project.image}
                        alt={project.title}
                        sx={{
                            objectFit: 'cover',
                            position: 'relative',
                            justifyContent: 'center',
                            zIndex: 1,
                            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                            transform: isHovered ? 'scale(1.03)' : 'scale(1)',
                            filter: isHovered ? 'brightness(1.05)' : 'brightness(1)'
                        }}
                    />
                )}

                <CardContent sx={{
                    flexGrow: 1,
                    position: 'relative',
                    zIndex: 1,
                    background: theme.palette.background.paper,
                    p: isMobile ? theme.spacing(2) : theme.spacing(3),
                    transition: 'background 0.3s ease'
                }}>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        mb: 2
                    }}>
                        <Typography
                            variant={isMobile ? "h6" : "h5"}
                            component="h2"
                            sx={{
                                fontWeight: 800,
                                background: `linear-gradient(90deg, 
                                    ${theme.palette.primary.main}, 
                                    ${theme.palette.secondary.main})`,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundSize: '200% auto',
                                animation: isHovered ? `${gradientBackground} 3s ease infinite` : 'none'
                            }}
                        >
                            {project.title}
                        </Typography>
                        {project.featured && (
                            <Tooltip title="Featured Project" arrow>
                                <StarBorderIcon
                                    sx={{
                                        ml: 1,
                                        color: theme.palette.warning.main,
                                        animation: `${floatAnimation} 3s ease infinite`,
                                        fontSize: isMobile ? '1rem' : 'inherit'
                                    }}
                                />
                            </Tooltip>
                        )}
                    </Box>

                    <Typography
                        variant={isMobile ? "body2" : "body1"}
                        color="text.secondary"
                        paragraph
                        sx={{
                            mb: 3,
                            lineHeight: 1.7,
                            position: 'relative',
                            '&:after': {
                                content: '""',
                                position: 'absolute',
                                bottom: theme.spacing(-2),
                                left: 0,
                                width: '40px',
                                height: '3px',
                                background: `linear-gradient(90deg, 
                                    ${theme.palette.primary.main}, 
                                    ${theme.palette.secondary.main})`,
                                borderRadius: '3px'
                            }
                        }}
                    >
                        {project.description}
                    </Typography>

                    <Box sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 0.5,
                        mt: 'auto'
                    }}>
                        {project.technologies.split(',').map(tech => (
                            <Tooltip key={tech.trim()} title={tech.trim()} arrow>
                                <Chip
                                    label={tech.trim()}
                                    size={isMobile ? "small" : "medium"}
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: isMobile ? '0.7rem' : '0.8125rem',
                                        background: theme.palette.mode === 'dark' ?
                                            `rgba(${theme.palette.primary.dark.replace(/[^\d,]/g, '').split(',').slice(0, 3).join(',')}, 0.2)` :
                                            `rgba(${theme.palette.primary.light.replace(/[^\d,]/g, '').split(',').slice(0, 3).join(',')}, 0.2)`,
                                        color: theme.palette.text.primary,
                                        border: `1px solid ${theme.palette.divider}`,
                                        '&:hover': {
                                            transform: 'scale(1.05)',
                                            background: theme.palette.mode === 'dark' ?
                                                `rgba(${theme.palette.primary.dark.replace(/[^\d,]/g, '').split(',').slice(0, 3).join(',')}, 0.3)` :
                                                `rgba(${theme.palette.primary.light.replace(/[^\d,]/g, '').split(',').slice(0, 3).join(',')}, 0.3)`
                                        },
                                        transition: 'all 0.2s ease'
                                    }}
                                />
                            </Tooltip>
                        ))}
                    </Box>
                </CardContent>
            </Card>
        </Grow>
    );
};

export default ProjectCard;