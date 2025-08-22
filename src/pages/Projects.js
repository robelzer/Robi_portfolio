import React, { useState, useEffect, useMemo } from 'react';
import {
    Container,
    Typography,
    Grid,
    Box,
    useTheme,
    useMediaQuery,
    AppBar,
    Toolbar,
    IconButton,
    Menu,
    MenuItem,
    Avatar,
    Zoom,
    Button,
    Chip,
    alpha,
    Slide,
    Grow,
    useScrollTrigger,
    Fab,
    Card,
    CardContent,
    CardMedia,
    CardActions
} from '@mui/material';
import {
    Menu as MenuIcon,
    Home as HomeIcon,
    Work as WorkIcon,
    Info as InfoIcon,
    ContactMail as ContactIcon,
    Code as CodeIcon,
    Star as StarIcon,
    TrendingUp as TrendingUpIcon,
    KeyboardArrowUp as KeyboardArrowUpIcon,
    Rocket as RocketIcon,
    GitHub as GitHubIcon,
    Launch as LaunchIcon
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import logo from '../asset/images/rova.jpg';

// Import your local images
import portfolioImage from '../asset/images/portfolio.png';
import learningSystemImage from '../asset/images/learning-system.png';
import regionManagementImage from '../asset/images/region-management.png';

// Constants
const PROJECT_STATS = [
    { number: 3, label: "Projects", suffix: "+" },
    { number: 2, label: "Clients", suffix: "" },
    { number: 100, label: "Satisfaction", suffix: "%" },
];

const NAV_ITEMS = [
    { name: 'Home', icon: <HomeIcon sx={{ mr: 1 }} />, path: '/' },
    { name: 'About', icon: <InfoIcon sx={{ mr: 1 }} />, path: '/about' },
    { name: 'Projects', icon: <WorkIcon sx={{ mr: 1 }} />, path: '/projects' },
    { name: 'Skills', icon: <CodeIcon sx={{ mr: 1 }} />, path: '/skills' },
    { name: 'Contact', icon: <ContactIcon sx={{ mr: 1 }} />, path: '/contact' },
];

// Scroll to top component
function ScrollTop({ children }) {
    const trigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 100,
    });

    const handleClick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <Zoom in={trigger}>
            <Box
                onClick={handleClick}
                role="presentation"
                sx={{ position: 'fixed', bottom: 16, right: 16, zIndex: 1000 }}
            >
                {children}
            </Box>
        </Zoom>
    );
}

// Particle Background Component - Simplified for mobile
function ParticleBackground({ theme }) {
    return (
        <Box sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 0
        }}>
            {[...Array(8)].map((_, i) => (
                <Box
                    key={i}
                    sx={{
                        position: 'absolute',
                        width: 4,
                        height: 4,
                        borderRadius: '50%',
                        background: `linear-gradient(45deg, ${alpha(theme.palette.primary.main, 0.4)}, ${alpha(theme.palette.secondary.main, 0.4)})`,
                        opacity: Math.random() * 0.4 + 0.2,
                        animation: `float${Math.floor(Math.random() * 2) + 1} ${Math.random() * 8 + 8}s infinite ease-in-out`,
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                    }}
                />
            ))}
        </Box>
    );
}

// Mobile Project Card Component
function MobileProjectCard({ project, theme }) {
    return (
        <Card sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 3,
            overflow: 'hidden',
            boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.1)}`,
            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            transition: 'all 0.3s ease',
            '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: `0 12px 24px ${alpha(project.accentColor || theme.palette.primary.main, 0.2)}`,
            }
        }}>
            <CardMedia
                component="img"
                height="180"
                image={project.image}
                alt={project.title}
                sx={{ objectFit: 'cover' }}
            />
            <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Typography variant="h6" fontWeight={700} sx={{
                        background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        {project.title}
                    </Typography>
                    <Chip
                        label={project.status}
                        size="small"
                        color={project.status === "Live" ? "success" : project.status === "Deployed" ? "primary" : "warning"}
                        sx={{ fontSize: '0.7rem', height: 24 }}
                    />
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.5 }}>
                    {project.description.length > 120
                        ? `${project.description.substring(0, 120)}...`
                        : project.description}
                </Typography>

                <Box sx={{ mb: 2 }}>
                    <Chip
                        label={project.category}
                        size="small"
                        variant="outlined"
                        sx={{
                            fontSize: '0.7rem',
                            borderColor: alpha(project.accentColor || theme.palette.primary.main, 0.5),
                            color: project.accentColor || theme.palette.primary.main,
                            mb: 1
                        }}
                    />
                </Box>

                <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                    {project.technologies.length > 80
                        ? `${project.technologies.substring(0, 80)}...`
                        : project.technologies}
                </Typography>
            </CardContent>
            <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                    size="small"
                    startIcon={<GitHubIcon />}
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                        borderRadius: 2,
                        textTransform: 'none',
                        fontSize: '0.8rem'
                    }}
                >
                    Code
                </Button>
                <Button
                    size="small"
                    startIcon={<LaunchIcon />}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                        borderRadius: 2,
                        textTransform: 'none',
                        fontSize: '0.8rem'
                    }}
                >

                </Button>
            </CardActions>
        </Card>
    );
}

// Hero Section Component - Mobile Optimized
function HeroSection({ isMobile, isSmallMobile, theme, animatedStats }) {
    const [currentText, setCurrentText] = useState(0);

    const innovativeTexts = [
        "Robel with Innovative Projects",
        "Robel with Creative Solutions",
        "Robel with Cutting-Edge Development",
        "Robel with User-Centered Design",
        "Robel with Modern Web Apps",
        "Robel with Full-Stack Excellence"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentText((prev) => (prev + 1) % innovativeTexts.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [innovativeTexts.length]);

    return (
        <Box sx={{
            textAlign: 'center',
            mb: isMobile ? 3 : 4,
            px: isSmallMobile ? 1 : 0
        }}>
            <Grow in timeout={1500}>
                <Chip
                    icon={<RocketIcon sx={{ fontSize: '1rem' }} />}
                    label={innovativeTexts[currentText]}
                    sx={{
                        mb: 2,
                        background: `linear-gradient(45deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                        color: 'white',
                        fontWeight: 600,
                        px: 1.5,
                        py: 0.5,
                        fontSize: '0.8rem',
                        boxShadow: `0 3px 10px ${alpha(theme.palette.primary.main, 0.3)}`,
                        '& .MuiChip-icon': {
                            color: 'white',
                            ml: 0.5
                        },
                        maxWidth: '90%',
                        mx: 'auto'
                    }}
                />
            </Grow>

            <Slide direction="down" in timeout={1200}>
                <Typography
                    variant={isSmallMobile ? "h4" : "h3"}
                    sx={{
                        fontWeight: 800,
                        background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        mb: 1.5,
                        fontSize: { xs: '1.8rem', sm: '2.2rem' },
                        px: 1
                    }}
                >
                    My Projects
                </Typography>
            </Slide>

            <Slide direction="up" in timeout={1800}>
                <Typography
                    variant={isSmallMobile ? "body2" : "body1"}
                    color="text.secondary"
                    sx={{
                        maxWidth: '100%',
                        mx: 'auto',
                        lineHeight: 1.4,
                        mb: 3,
                        px: 1.5,
                        fontSize: { xs: '0.9rem', sm: '1rem' }
                    }}
                >
                    Explore my portfolio of cutting-edge web applications and solutions.
                </Typography>
            </Slide>

            <Grid container spacing={2} sx={{ justifyContent: 'center', mb: 3, px: 1 }}>
                {PROJECT_STATS.map((stat, index) => (
                    <Grid item xs={4} key={index}>
                        <Grow in timeout={2000 + index * 300}>
                            <Box sx={{
                                textAlign: 'center',
                                p: 1.5,
                                background: alpha(theme.palette.background.paper, 0.8),
                                borderRadius: 3,
                                boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
                                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                            }}>
                                <Typography variant="h5" fontWeight={800} color="primary">
                                    {animatedStats[index]}{stat.suffix}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                                    {stat.label}
                                </Typography>
                            </Box>
                        </Grow>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}

// Projects Grid Component - Mobile Optimized
function ProjectsGrid({ projects, isMobile, theme, isSmallMobile }) {
    return (
        <Box sx={{ mb: 4, px: isSmallMobile ? 1 : 2 }}>
            <Grow in timeout={1500}>
                <Typography variant="h5" fontWeight={700} sx={{
                    mb: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: `linear-gradient(45deg, ${theme.palette.text.primary} 30%, ${theme.palette.primary.main} 90%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontSize: { xs: '1.4rem', sm: '1.6rem' }
                }}>
                    <StarIcon sx={{ mr: 1, color: theme.palette.warning.main, fontSize: '1.5rem' }} />
                    Featured Projects
                    <StarIcon sx={{ ml: 1, color: theme.palette.warning.main, fontSize: '1.5rem' }} />
                </Typography>
            </Grow>

            <Grid container spacing={2}>
                {projects.map((project, index) => (
                    <Grid item xs={12} key={project.id}>
                        <Zoom in style={{ transitionDelay: `${index * 200}ms` }}>
                            <Box>
                                <MobileProjectCard
                                    project={project}
                                    theme={theme}
                                />
                            </Box>
                        </Zoom>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}

// Call to Action Component - Mobile Optimized
function CallToAction({ theme, isSmallMobile }) {
    return (
        <Slide direction="up" in timeout={2000}>
            <Box sx={{
                textAlign: 'center',
                background: `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.1)} 0%, ${alpha(theme.palette.secondary.light, 0.1)} 100%)`,
                borderRadius: 3,
                p: { xs: 2.5, sm: 3 },
                mt: 3,
                mx: isSmallMobile ? 1 : 2,
                position: 'relative',
                overflow: 'hidden',
                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                '&:before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                }
            }}>
                <Typography variant="h6" fontWeight={700} gutterBottom sx={{ mb: 1.5, fontSize: { xs: '1.1rem', sm: '1.2rem' } }}>
                    Ready to Bring Your Vision to Life?
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{
                    mb: 3,
                    mx: 'auto',
                    fontSize: { xs: '0.9rem', sm: '1rem' }
                }}>
                    I'm available for freelance projects. Let's create something extraordinary.
                </Typography>
                <Button
                    variant="contained"
                    size={isSmallMobile ? "medium" : "large"}
                    component={Link}
                    to="/contact"
                    endIcon={<TrendingUpIcon />}
                    sx={{
                        background: `linear-gradient(45deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                        borderRadius: 2,
                        px: 2,
                        py: 1,
                        fontWeight: 500,
                        fontSize: { xs: '0.9rem', sm: '1rem' },
                        boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.3)}`,
                        '&:hover': {
                            boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
                        }
                    }}
                >
                    Start a Project
                </Button>
            </Box>
        </Slide>
    );
}

export default function Projects() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [anchorEl, setAnchorEl] = useState(null);
    const [animatedStats, setAnimatedStats] = useState([0, 0, 0]);
    const open = Boolean(anchorEl);

    const projects = useMemo(() => [
        {
            id: 1,
            title: "Robel Portfolio",
            description: "A modern, responsive portfolio website showcasing my skills, projects, and professional journey. Built with cutting-edge technologies to demonstrate full-stack capabilities with elegant UI/UX design principles.",
            technologies: "React, Material-UI, Django, REST API, Framer Motion",
            image: portfolioImage,
            github_url: "https://github.com/robelzer/robelpor",
            url: "https://github.com/robelzer/robelpor",
            featured: true,
            status: "Live",
            category: "Full Stack",
            accentColor: theme.palette.primary.main
        },
        {
            id: 2,
            title: "ECE Digital Learning System",
            description: "A comprehensive learning management system for Electrical and Computer Engineering departments. Facilitates course management, content delivery, assignment submission, and performance analytics for students and faculty.",
            technologies: "Django, Bootstrap 5, PostgreSQL, Celery, Redis",
            image: learningSystemImage,
            github_url: "https://github.com/robelzer/Robel_ECE",
            url: "https://github.com/robelzer/Robel_ECE",
            featured: true,
            status: "In Development",
            category: "Full Stack",
            accentColor: theme.palette.secondary.main
        },
        {
            id: 3,
            title: "Ethiopian Region Management",
            description: "An administrative system for managing Ethiopia's regional divisions with data visualization, reporting tools, and user management. Streamlines governmental operations and improves public service delivery.",
            technologies: "Django, Bootstrap 5, Chart.js, Leaflet Maps, Docker",
            image: regionManagementImage,
            github_url: "https://github.com/robelzer/robe_region/",
            url: "https://github.com/robelzer/robe_region/",
            featured: false,
            status: "In Development",
            category: "Full Stack",
            accentColor: theme.palette.info.main
        }
    ], [theme]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimatedStats(PROJECT_STATS.map(stat => stat.number));
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    return (
        <>
            {/* AppBar - Mobile Optimized */}
            <AppBar position="fixed" sx={{
                background: theme.palette.background.paper,
                color: theme.palette.text.primary,
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            }}>
                <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 1, sm: 2 }, minHeight: '64px !important' }}>
                    {/* Logo on left */}
                    <Slide direction="right" in={true} timeout={800}>
                        <Link
                            to="/"
                            style={{
                                textDecoration: 'none',
                                color: 'inherit',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            <Avatar
                                src={logo}
                                alt="Logo"
                                sx={{
                                    width: 40,
                                    height: 40,
                                    border: `2px solid ${theme.palette.primary.main}`,
                                }}
                            />
                            <Typography variant="h6" sx={{
                                fontWeight: 700,
                                fontSize: { xs: '1rem', sm: '1.1rem' },
                                color: theme.palette.primary.main,
                                display: { xs: 'none', sm: 'block' }
                            }}>
                                Robel | Developer
                            </Typography>
                        </Link>
                    </Slide>

                    {/* Mobile Navigation */}
                    <Slide direction="left" in={true} timeout={1000}>
                        <IconButton
                            size="large"
                            edge="end"
                            color="inherit"
                            aria-label="menu"
                            onClick={handleMenuOpen}
                            sx={{
                                color: theme.palette.primary.main,
                            }}
                        >
                            <MenuIcon fontSize={isSmallMobile ? "medium" : "large"} />
                        </IconButton>
                    </Slide>
                </Toolbar>

                {/* Mobile Menu */}
                <Menu
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleMenuClose}
                    PaperProps={{
                        elevation: 8,
                        sx: {
                            backgroundColor: theme.palette.background.paper,
                            minWidth: 180,
                            borderRadius: '8px',
                            mt: 1,
                        }
                    }}
                >
                    {NAV_ITEMS.map((item) => (
                        <MenuItem
                            key={item.name}
                            onClick={handleMenuClose}
                            component={Link}
                            to={item.path}
                            sx={{ py: 1.5 }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                {React.cloneElement(item.icon, {
                                    sx: { color: theme.palette.primary.main, mr: 1.5, fontSize: '1.2rem' }
                                })}
                                <Typography variant="body1" sx={{ fontSize: '0.95rem' }}>
                                    {item.name}
                                </Typography>
                            </Box>
                        </MenuItem>
                    ))}
                </Menu>
            </AppBar>

            <Box id="back-to-top-anchor" sx={{
                position: 'relative',
                background: `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.light, 0.03)} 50%, ${theme.palette.background.default} 100%)`,
                minHeight: '100vh',
                pt: { xs: '64px', sm: '68px' },
                overflow: 'hidden'
            }}>
                <ParticleBackground theme={theme} />

                <Container maxWidth="lg" sx={{ py: isMobile ? 2 : 3, position: 'relative', zIndex: 1, px: { xs: 1, sm: 2 } }}>
                    <HeroSection
                        isMobile={isMobile}
                        isSmallMobile={isSmallMobile}
                        theme={theme}
                        animatedStats={animatedStats}
                    />

                    <ProjectsGrid
                        projects={projects}
                        isMobile={isMobile}
                        theme={theme}
                        isSmallMobile={isSmallMobile}
                    />

                    <CallToAction theme={theme} isSmallMobile={isSmallMobile} />
                </Container>

                <ScrollTop>
                    <Fab color="primary" size="small" aria-label="scroll back to top"
                        sx={{
                            background: `linear-gradient(45deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                            boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
                            '&:hover': {
                                boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.4)}`,
                            }
                        }}
                    >
                        <KeyboardArrowUpIcon />
                    </Fab>
                </ScrollTop>
            </Box>
        </>
    );
}