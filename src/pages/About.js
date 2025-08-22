import React, { useState, useEffect, useRef } from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
    Paper,
    useTheme,
    useMediaQuery,
    Avatar,
    Chip,
    Divider,
    Fade,
    Slide,
    Zoom,
    styled,
    AppBar,
    Toolbar,
    IconButton,
    Menu,
    MenuItem,
    Button,
    Fab,
    useScrollTrigger
} from '@mui/material';
import {
    School,
    Work,
    Code,
    Public,
    Psychology,
    DeveloperMode,
    Bolt,
    AutoAwesome,
    Menu as MenuIcon,
    Home as HomeIcon,
    Work as WorkIcon,
    Info as InfoIcon,
    ContactMail as ContactIcon,
    Code as CodeIcon,
    KeyboardArrowUp,
    Download
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import logo from '../asset/images/rova.jpg';
import profileImage from '../asset/images/41.png';

// Styled components matching Home.js styling
const GradientTypography = styled(Typography)(({ theme }) => ({
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'inline-block',
    fontWeight: 700,
    letterSpacing: '0.5px',
    textShadow: '0 0 10px rgba(100, 149, 237, 0.5)'
}));

const AnimatedPaper = styled(Paper)(({ theme }) => ({
    transition: 'all 0.3s ease',
    background: theme.palette.background.default,
    border: `1px solid ${theme.palette.divider}`,
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: theme.shadows[6],
        borderColor: theme.palette.primary.light
    }
}));

const QualityCard = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(2),
    borderRadius: '12px',
    background: theme.palette.mode === 'dark' ?
        'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
    transition: 'all 0.3s ease',
    '&:hover': {
        background: `linear-gradient(90deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
        transform: 'translateY(-3px)',
        boxShadow: `0 4px 20px ${theme.palette.primary.light}`,
        color: theme.palette.common.white,
        '& svg': {
            color: theme.palette.common.white + '!important'
        }
    }
}));

// Scroll to top component
function ScrollTop({ children }) {
    const trigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 100,
    });

    const handleClick = (event) => {
        const anchor = (event.target.ownerDocument || document).querySelector(
            '#back-to-top-anchor',
        );
        if (anchor) {
            anchor.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });
        }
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

// Typewriter effect component
const TypewriterText = ({ text, delay = 100, variant = "body1", sx = {} }) => {
    const [currentText, setCurrentText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [speed, setSpeed] = useState(delay);

    useEffect(() => {
        if (currentIndex === text.length && !isDeleting) {
            setTimeout(() => setIsDeleting(true), 2000);
            return;
        }

        if (currentIndex === 0 && isDeleting) {
            setIsDeleting(false);
            return;
        }

        const timeout = setTimeout(() => {
            setCurrentText(prev => isDeleting
                ? prev.substring(0, prev.length - 1)
                : prev + text[currentIndex]
            );
            setCurrentIndex(prev => isDeleting ? prev - 1 : prev + 1);
            setSpeed(isDeleting ? delay / 2 : delay);
        }, speed);

        return () => clearTimeout(timeout);
    }, [currentIndex, delay, isDeleting, speed, text]);

    return (
        <Typography variant={variant} sx={sx}>
            {currentText}
            <Box component="span" sx={{ animation: 'blink 1s infinite' }}>|</Box>
        </Typography>
    );
};

// Parallax effect component
const useParallax = (speed = 0.5) => {
    const [offset, setOffset] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (ref.current) {
                const elementTop = ref.current.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;

                if (elementTop < windowHeight && elementTop > -ref.current.offsetHeight) {
                    setOffset((windowHeight - elementTop) * speed);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [speed]);

    return [ref, offset];
};

export default function About() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [anchorEl, setAnchorEl] = useState(null);
    const [activeSection, setActiveSection] = useState('about');
    const open = Boolean(anchorEl);

    // Parallax effect for profile image
    const [profileRef, profileOffset] = useParallax(0.3);

    const navItems = [
        { name: 'Home', icon: <HomeIcon sx={{ mr: 1 }} />, path: '/' },
        { name: 'About', icon: <InfoIcon sx={{ mr: 1 }} />, path: '/about' },
        { name: 'Projects', icon: <WorkIcon sx={{ mr: 1 }} />, path: '/projects' },
        { name: 'Skills', icon: <CodeIcon sx={{ mr: 1 }} />, path: '/skills' },
        { name: 'Contact', icon: <ContactIcon sx={{ mr: 1 }} />, path: '/contact' },
    ];

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    // Intersection Observer for active section highlighting
    useEffect(() => {
        const sections = document.querySelectorAll('section[id]');

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        }, { threshold: 0.5 });

        sections.forEach(section => observer.observe(section));

        return () => {
            sections.forEach(section => observer.unobserve(section));
        };
    }, []);

    const expertiseAreas = [
        "Machine Learning with Optical Fiber Communication",
        "Machine Learning with Wireless Vehicular Communication",
        "Machine Learning with Antenna/RF Design",
        "Machine Learning with Information Theory",
        "Full Stack Web Development (Django)",
        "Cognitive Radio Systems",
        "Satellite Communication",
        "Data Communication Networks"
    ];

    const personalQualities = [
        { icon: <Bolt color="primary" />, text: "Energetic & Passionate" },
        { icon: <AutoAwesome color="primary" />, text: "Fast Learner" },
        { icon: <Work color="primary" />, text: "Multitasking Abilities" },
        { icon: <Psychology color="primary" />, text: "Problem Solver" },
        { icon: <Public color="primary" />, text: "Open-minded" },
        { icon: <DeveloperMode color="primary" />, text: "Innovative Thinker" }
    ];

    // Download CV function
    const downloadCV = () => {
        // This would typically link to an actual CV file
        alert("Downloading CV...");
        // window.open('/path/to/cv.pdf', '_blank');
    };

    return (
        <>
            {/* Responsive AppBar - Same as Home.js */}
            <AppBar position="fixed" sx={{
                backgroundColor: theme.palette.background.default,
                color: theme.palette.text.primary,
                boxShadow: 'none',
                borderBottom: `1px solid ${theme.palette.divider}`,
                backdropFilter: 'blur(8px)',
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))',
                transition: 'all 0.3s ease',
            }}>
                <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 4 } }}>
                    {/* Logo on left */}
                    <Link
                        to="/"
                        style={{
                            textDecoration: 'none',
                            color: 'inherit',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '16px'
                        }}
                    >
                        <Avatar
                            src={logo}
                            alt="Logo"
                            sx={{
                                width: 40,
                                height: 40,
                                border: `2px solid ${theme.palette.primary.main}`,
                                boxShadow: theme.shadows[4],
                                transition: 'transform 0.3s ease',
                                '&:hover': {
                                    transform: 'rotate(15deg)'
                                }
                            }}
                        />
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Robel | Full Stack Developer
                        </Typography>
                    </Link>

                    {/* Desktop Navigation */}
                    {!isMobile && (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            {navItems.map((item) => (
                                <Button
                                    key={item.name}
                                    component={Link}
                                    to={item.path}
                                    color="inherit"
                                    startIcon={item.icon}
                                    sx={{
                                        textTransform: 'none',
                                        fontWeight: item.name.toLowerCase() === activeSection ? 700 : 500,
                                        borderRadius: '8px',
                                        px: 2,
                                        py: 1,
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            backgroundColor: theme.palette.action.hover,
                                            transform: 'translateY(-2px)',
                                        },
                                        ...(item.name.toLowerCase() === activeSection && {
                                            background: `linear-gradient(135deg, ${theme.palette.primary.main}20 0%, ${theme.palette.secondary.main}20 100%)`,
                                            border: `1px solid ${theme.palette.primary.main}30`
                                        })
                                    }}
                                >
                                    {item.name}
                                </Button>
                            ))}
                            <Button
                                variant="contained"
                                startIcon={<Download />}
                                onClick={downloadCV}
                                sx={{
                                    ml: 2,
                                    textTransform: 'none',
                                    borderRadius: '8px',
                                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                    boxShadow: `0 4px 15px ${theme.palette.primary.main}40`,
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-2px)',
                                        boxShadow: `0 6px 20px ${theme.palette.primary.main}60`,
                                    }
                                }}
                            >
                                Download CV
                            </Button>
                        </Box>
                    )}

                    {/* Mobile Navigation */}
                    {isMobile && (
                        <IconButton
                            size="large"
                            edge="end"
                            color="inherit"
                            aria-label="menu"
                            onClick={handleMenuOpen}
                            sx={{
                                color: theme.palette.primary.main,
                                '&:hover': {
                                    backgroundColor: theme.palette.action.hover,
                                }
                            }}
                        >
                            <MenuIcon fontSize="large" />
                        </IconButton>
                    )}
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
                            minWidth: 250,
                            borderRadius: '12px',
                            overflow: 'hidden',
                            mt: 1,
                            '& .MuiMenuItem-root': {
                                padding: '12px 20px',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    backgroundColor: theme.palette.action.hover,
                                    transform: 'translateX(5px)',
                                }
                            }
                        }
                    }}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                    {navItems.map((item) => (
                        <MenuItem
                            key={item.name}
                            onClick={handleMenuClose}
                            component={Link}
                            to={item.path}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                {item.icon}
                                <Typography variant="body1" sx={{ ml: 1 }}>
                                    {item.name}
                                </Typography>
                            </Box>
                        </MenuItem>
                    ))}
                    <MenuItem onClick={downloadCV}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Download sx={{ mr: 1 }} />
                            <Typography variant="body1" sx={{ ml: 1 }}>
                                Download CV
                            </Typography>
                        </Box>
                    </MenuItem>
                </Menu>
            </AppBar>

            {/* Anchor for scroll to top */}
            <Toolbar id="back-to-top-anchor" />

            {/* Main Content */}
            <Container
                maxWidth="lg"
                sx={{
                    minHeight: '100vh',
                    py: 4,
                    pt: { xs: '80px', md: '100px' },
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                {/* Animated Title Section - Matches Home.js center alignment */}
                <Slide in={true} direction="down" timeout={500}>
                    <Box sx={{ textAlign: 'center', mb: 6, width: '100%' }}>
                        <GradientTypography
                            variant={isMobile ? "h4" : "h3"}
                            gutterBottom
                            sx={{
                                py: 1,
                                mb: 2
                            }}
                        >
                            About Me
                        </GradientTypography>
                        <TypewriterText
                            text="Passionate Developer & Researcher"
                            variant="h6"
                            sx={{
                                color: theme.palette.text.secondary,
                                mb: 2,
                                '@keyframes blink': {
                                    '0%': { opacity: 1 },
                                    '50%': { opacity: 0 },
                                    '100%': { opacity: 1 }
                                }
                            }}
                        />
                        <Divider sx={{
                            width: '100px',
                            height: '4px',
                            background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                            margin: '0 auto',
                            borderRadius: '2px'
                        }} />
                    </Box>
                </Slide>

                {/* Profile Section - Matches Home.js card styling */}
                <Fade in={true} timeout={800}>
                    <AnimatedPaper
                        elevation={3}
                        sx={{
                            p: { xs: 3, md: 4 },
                            mb: 6,
                            borderRadius: '16px',
                            background: theme.palette.background.default,
                            width: '100%',
                            maxWidth: '900px',
                            position: 'relative',
                            overflow: 'hidden',
                            '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                height: '4px',
                                background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                transform: 'scaleX(0)',
                                transformOrigin: '0% 50%',
                                transition: 'transform 0.5s ease',
                            },
                            '&:hover::before': {
                                transform: 'scaleX(1)'
                            }
                        }}
                    >
                        <Grid container spacing={4} alignItems="center" justifyContent="center">
                            <Grid item xs={12} md={4} sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Box
                                    ref={profileRef}
                                    sx={{
                                        transform: `translateY(${profileOffset}px)`,
                                        transition: 'transform 0.1s ease-out'
                                    }}
                                >
                                    <Zoom in={true} timeout={100}>
                                        <Avatar
                                            alt="Robel Zerihun Siyum"
                                            src={profileImage}
                                            sx={{
                                                width: { xs: 80, md: 120 },
                                                height: { xs: 80, md: 120 },
                                                border: `1px solid ${theme.palette.primary.main}`,
                                                boxShadow: `0 0 1px ${theme.palette.primary.light}`,
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    transform: 'scale(1.05)',
                                                    boxShadow: `0 0 3px ${theme.palette.primary.main}`
                                                }
                                            }}
                                        />
                                    </Zoom>
                                </Box>
                                <br />
                                <br />
                                <br />
                                <br />
                            </Grid>
                            <Grid item xs={12} md={8}>
                                <Typography
                                    variant={isMobile ? "h6" : "h5"}
                                    gutterBottom
                                    sx={{
                                        fontWeight: 600,
                                        color: theme.palette.text.primary,
                                        mb: 3,
                                        textAlign: { xs: 'center', md: 'left' }
                                    }}
                                >
                                    Hello, I'm <Box component="span" sx={{ color: theme.palette.primary.main }}>Robel Zerihun Siyum</Box>
                                </Typography>
                                <Typography variant="body1" paragraph sx={{
                                    color: theme.palette.text.secondary,
                                    mb: 3,
                                    lineHeight: 1.6,
                                    textAlign: { xs: 'center', md: 'left' }
                                }}>
                                    Lecturer and Researcher in the Electrical and Computer Engineering Department
                                    at the University of Gondar.
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                                    <School sx={{ color: theme.palette.primary.main, mr: 2 }} />
                                    <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
                                        <strong>M.Sc.</strong> in Communication System Engineering (2023)
                                    </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                                    <School sx={{ color: theme.palette.primary.main, mr: 2 }} />
                                    <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
                                        <strong>B.Sc.</strong> in Electrical and Computer Engineering (2018)
                                    </Typography>
                                </Box>
                                <Typography variant="body1" sx={{
                                    color: theme.palette.text.secondary,
                                    lineHeight: 1.6,
                                    textAlign: { xs: 'center', md: 'left' }
                                }}>
                                    I bridge the gap between hardware and software with innovative solutions,
                                    combining my engineering expertise with full-stack development skills.
                                </Typography>
                            </Grid>
                        </Grid>
                    </AnimatedPaper>
                </Fade>

                {/* Expertise Sections - Grid layout similar to Home.js */}
                <Box sx={{ width: '100%', maxWidth: '1200px' }}>
                    <Grid container spacing={8}>
                        <Grid item xs={12} md={6}>
                            <Fade in={true} timeout={1000}>
                                <AnimatedPaper
                                    elevation={3}
                                    sx={{
                                        p: 3,
                                        height: '100%',
                                        borderRadius: '16px',
                                        background: theme.palette.background.default,
                                        position: 'relative',
                                        overflow: 'hidden',
                                        '&::after': {
                                            content: '""',
                                            position: 'absolute',
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            height: '4px',
                                            background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                            transform: 'scaleX(0)',
                                            transformOrigin: '100% 50%',
                                            transition: 'transform 0.5s ease',
                                        },
                                        '&:hover::after': {
                                            transform: 'scaleX(1)'
                                        }
                                    }}
                                >
                                    <Typography
                                        variant="h6"
                                        gutterBottom
                                        sx={{
                                            fontWeight: 600,
                                            display: 'flex',
                                            alignItems: 'center',
                                            color: theme.palette.text.primary,
                                            mb: 2
                                        }}
                                    >
                                        <Code sx={{ color: theme.palette.primary.main, mr: 2 }} />
                                        Research & Expertise
                                    </Typography>
                                    <Divider sx={{
                                        mb: 3,
                                        background: `linear-gradient(90deg, transparent 0%, ${theme.palette.primary.main} 50%, transparent 100%)`
                                    }} />
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
                                        {expertiseAreas.map((area, index) => (
                                            <Zoom in={true} key={index} timeout={800 + (index * 100)}>
                                                <Chip
                                                    label={area}
                                                    color="primary"
                                                    variant="outlined"
                                                    sx={{
                                                        mb: 1.5,
                                                        borderColor: theme.palette.primary.light,
                                                        color: theme.palette.text.primary,
                                                        '&:hover': {
                                                            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                                            color: theme.palette.common.white,
                                                            borderColor: 'transparent',
                                                            transform: 'scale(1.05)',
                                                            boxShadow: `0 4px 15px ${theme.palette.primary.light}`
                                                        },
                                                        transition: 'all 0.3s ease'
                                                    }}
                                                />
                                            </Zoom>
                                        ))}
                                    </Box>
                                </AnimatedPaper>
                            </Fade>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Fade in={true} timeout={1200}>
                                <AnimatedPaper
                                    elevation={3}
                                    sx={{
                                        p: 3,
                                        height: '100%',
                                        borderRadius: '16px',
                                        background: theme.palette.background.default,
                                        position: 'relative',
                                        overflow: 'hidden',
                                        '&::after': {
                                            content: '""',
                                            position: 'absolute',
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            height: '4px',
                                            background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                            transform: 'scaleX(0)',
                                            transformOrigin: '100% 50%',
                                            transition: 'transform 0.5s ease',
                                        },
                                        '&:hover::after': {
                                            transform: 'scaleX(1)'
                                        }
                                    }}
                                >
                                    <Typography
                                        variant="h6"
                                        gutterBottom
                                        sx={{
                                            fontWeight: 600,
                                            display: 'flex',
                                            alignItems: 'center',
                                            color: theme.palette.text.primary,
                                            mb: 2
                                        }}
                                    >
                                        <Work sx={{ color: theme.palette.primary.main, mr: 2 }} />
                                        Professional Responsibilities
                                    </Typography>
                                    <Divider sx={{
                                        mb: 3,
                                        background: `linear-gradient(90deg, transparent 0%, ${theme.palette.primary.main} 50%, transparent 100%)`
                                    }} />

                                    <Box component="ul" sx={{
                                        pl: 2,
                                        '& li': {
                                            mb: 2,
                                            transition: 'all 0.3s ease',
                                            '&:hover': {
                                                transform: 'translateX(5px)',
                                                '& p': {
                                                    color: theme.palette.primary.main,
                                                    fontWeight: 500
                                                }
                                            }
                                        }
                                    }}>
                                        {[
                                            "Teaching undergraduate courses",
                                            "Conducting cutting-edge research",
                                            "Supervising student projects",
                                            "Managing team research projects",
                                            "Reviewing academic journals",
                                            "Developing innovative solutions"
                                        ].map((item, index) => (
                                            <Fade in={true} key={index} timeout={1000 + (index * 100)}>
                                                <li>
                                                    <Typography variant="body1" sx={{
                                                        color: theme.palette.text.secondary,
                                                        lineHeight: 1.6
                                                    }}>
                                                        {item}
                                                    </Typography>
                                                </li>
                                            </Fade>
                                        ))}
                                    </Box>
                                </AnimatedPaper>
                            </Fade>
                        </Grid>

                        <Grid item xs={12}>
                            <Fade in={true} timeout={1400}>
                                <AnimatedPaper
                                    elevation={3}
                                    sx={{
                                        p: 3,
                                        borderRadius: '16px',
                                        background: theme.palette.background.default,
                                        position: 'relative',
                                        overflow: 'hidden',
                                        '&::after': {
                                            content: '""',
                                            position: 'absolute',
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            height: '4px',
                                            background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                            transform: 'scaleX(0)',
                                            transformOrigin: '100% 50%',
                                            transition: 'transform 0.5s ease',
                                        },
                                        '&:hover::after': {
                                            transform: 'scaleX(1)'
                                        }
                                    }}
                                >
                                    <Typography
                                        variant="h6"
                                        gutterBottom
                                        sx={{
                                            fontWeight: 600,
                                            display: 'flex',
                                            alignItems: 'center',
                                            color: theme.palette.text.primary,
                                            mb: 2
                                        }}
                                    >
                                        <Psychology sx={{ color: theme.palette.primary.main, mr: 2 }} />
                                        Personal Attributes
                                    </Typography>
                                    <Divider sx={{
                                        mb: 3,
                                        background: `linear-gradient(90deg, transparent 0%, ${theme.palette.primary.main} 50%, transparent 100%)`
                                    }} />
                                    <Grid container spacing={2}>
                                        {personalQualities.map((quality, index) => (
                                            <Grid item xs={12} sm={6} md={4} key={index}>
                                                <Slide
                                                    in={true}
                                                    direction="up"
                                                    timeout={1000 + (index * 150)}
                                                >
                                                    <QualityCard>
                                                        {quality.icon}
                                                        <Typography
                                                            variant="body1"
                                                            sx={{
                                                                ml: 2,
                                                                color: 'inherit',
                                                                fontWeight: 500
                                                            }}
                                                        >
                                                            {quality.text}
                                                        </Typography>
                                                    </QualityCard>
                                                </Slide>
                                            </Grid>
                                        ))}
                                    </Grid>
                                </AnimatedPaper>
                            </Fade>
                        </Grid>
                    </Grid>
                </Box>
            </Container>

            {/* Scroll to top button */}
            <ScrollTop>
                <Fab
                    color="primary"
                    size="medium"
                    aria-label="scroll back to top"
                    sx={{
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                        '&:hover': {
                            transform: 'translateY(-3px)',
                            boxShadow: `0 6px 20px ${theme.palette.primary.main}60`,
                        }
                    }}
                >
                    <KeyboardArrowUp />
                </Fab>
            </ScrollTop>

            {/* Global styles for animations */}
            <style>
                {`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                .fade-in-up {
                    animation: fadeInUp 0.6s ease forwards;
                }
                
                @keyframes pulse {
                    0% {
                        transform: scale(1);
                    }
                    50% {
                        transform: scale(1.05);
                    }
                    100% {
                        transform: scale(1);
                    }
                }
                
                .pulse {
                    animation: pulse 2s infinite;
                }
                `}
            </style>
        </>
    );
}