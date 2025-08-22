import React, { useState, useEffect, useMemo } from 'react';
import {
    Container,
    Typography,
    Grid,
    Box,
    LinearProgress,
    Chip,
    Paper,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    useTheme,
    useMediaQuery,
    Fade,
    Zoom,
    Slide,
    Grow,
    AppBar,
    Toolbar,
    Button,
    IconButton,
    Menu,
    MenuItem,
    Avatar,
    alpha,
    useScrollTrigger,
    Fab
} from '@mui/material';
import {
    ExpandMore,
    Menu as MenuIcon,
    Home as HomeIcon,
    Work as WorkIcon,
    Info as InfoIcon,
    ContactMail as ContactIcon,
    Code as CodeIcon,

    Psychology as PsychologyIcon,
    Storage as StorageIcon,
    DataObject as DataObjectIcon,
    Cloud as CloudIcon,
    DesignServices as DesignServicesIcon,
    KeyboardArrowUp as KeyboardArrowUpIcon
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import logo from '../asset/images/rova.jpg';

// Scroll to top component
function ScrollTop(props) {
    const { children } = props;
    const trigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 100,
    });

    const handleClick = (event) => {
        const anchor = (event.target.ownerDocument || document).querySelector(
            '#back-to-top-anchor',
        );
        if (anchor) {
            anchor.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    return (
        <Zoom in={trigger}>
            <Box
                onClick={handleClick}
                role="presentation"
                sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}
            >
                {children}
            </Box>
        </Zoom>
    );
}

const SkillLevelBar = ({ level, theme, animated }) => {
    const value = (level / 5) * 100;
    const color = value > 80 ? theme.palette.success.main :
        value > 60 ? theme.palette.info.main :
            value > 40 ? theme.palette.warning.main :
                theme.palette.error.main;

    return (
        <Box sx={{ position: 'relative', width: '100%' }}>
            <LinearProgress
                variant="determinate"
                value={animated ? value : 0}
                sx={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    '& .MuiLinearProgress-bar': {
                        borderRadius: 4,
                        backgroundColor: color,
                        transition: 'width 0.8s ease',
                    }
                }}
            />
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    px: 1,
                    backgroundColor: alpha(theme.palette.background.paper, 0.7),
                    borderRadius: '0 4px 4px 0'
                }}
            >
                <Typography variant="caption" fontWeight="bold" color={color}>
                    {value}%
                </Typography>
            </Box>
        </Box>
    );
};

const SkillCard = ({ skill, theme, index }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimated(true);
        }, 300 + (index * 100));
        return () => clearTimeout(timer);
    }, [index]);

    return (
        <Grow in={true} timeout={800} style={{ transitionDelay: `${index * 100}ms` }}>
            <Paper
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                elevation={isHovered ? 4 : 2}
                sx={{
                    p: 2.5,
                    mb: 2,
                    transition: 'all 0.3s ease',
                    background: theme.palette.background.paper,
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                    position: 'relative',
                    overflow: 'hidden',
                    transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                    '&:before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '3px',
                        backgroundColor: theme.palette.primary.main,
                        transform: isHovered ? 'scaleX(1)' : 'scaleX(0)',
                        transformOrigin: 'left',
                        transition: 'transform 0.3s ease',
                    }
                }}
            >
                <Box position="relative" zIndex={1}>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                        <Typography variant="h6" sx={{ fontWeight: 600, flex: 1 }}>
                            {skill.name}
                        </Typography>
                        <Chip
                            label={skill.level_display}
                            size="small"
                            sx={{
                                fontWeight: 600,
                                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                color: theme.palette.primary.main,
                                ml: 1
                            }}
                        />
                    </Box>
                    <Box mt={2}>
                        <SkillLevelBar level={skill.level} theme={theme} animated={animated} />
                    </Box>
                </Box>
            </Paper>
        </Grow>
    );
};

export default function Skills() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [expanded, setExpanded] = useState('panel-1');
    const [anchorEl, setAnchorEl] = useState(null);
    const [animatedStats, setAnimatedStats] = useState([0, 0, 0]);
    const open = Boolean(anchorEl);

    // Category icons
    const categoryIcons = {
        1: <DesignServicesIcon sx={{ color: theme.palette.primary.main, fontSize: 24 }} />,
        2: <StorageIcon sx={{ color: theme.palette.info.main, fontSize: 24 }} />,
        3: <CloudIcon sx={{ color: theme.palette.warning.main, fontSize: 24 }} />,
        4: <DataObjectIcon sx={{ color: theme.palette.success.main, fontSize: 24 }} />,
        5: <PsychologyIcon sx={{ color: theme.palette.secondary.main, fontSize: 24 }} />
    };

    // Static skills data
    const categories = [
        {
            id: 1,
            name: "Frontend Development",
            description: "Creating responsive and interactive user interfaces with modern frameworks",
            skills: [
                { id: 1, name: "HTML5 & CSS3", level: 4, level_display: "Advanced" },
                { id: 2, name: "React.js", level: 4, level_display: "Advanced" },
                { id: 3, name: "Bootstrap", level: 4, level_display: "Advanced" },
                { id: 4, name: "Web Components", level: 4, level_display: "Advanced" },
                { id: 5, name: "JavaScript", level: 4, level_display: "Advanced" }
            ]
        },
        {
            id: 2,
            name: "Backend Development",
            description: "Building robust server-side applications and APIs",
            skills: [
                { id: 6, name: "Node.js (Express, NestJS)", level: 3, level_display: "Intermediate" },
                { id: 7, name: "Django (Python)", level: 5, level_display: "Expert" },
                { id: 8, name: "Python", level: 4, level_display: "Advanced" },
                { id: 9, name: "Java", level: 4, level_display: "Advanced" }
            ]
        },
        {
            id: 3,
            name: "DevOps & Deployment",
            description: "Infrastructure management and continuous integration/deployment",
            skills: [
                { id: 10, name: "Nginx/Apache", level: 3, level_display: "Intermediate" },
                { id: 11, name: "CI/CD (GitHub Actions, Jenkins)", level: 3, level_display: "Intermediate" },
                { id: 12, name: "Docker", level: 3, level_display: "Intermediate" }
            ]
        },
        {
            id: 4,
            name: "Database Management",
            description: "Designing and managing efficient data storage solutions",
            skills: [
                { id: 13, name: "SQL (PostgreSQL, MySQL, SQLite)", level: 4, level_display: "Advanced" },
                { id: 14, name: "NoSQL (MongoDB)", level: 3, level_display: "Intermediate" }
            ]
        },
        {
            id: 5,
            name: "Tools & Technologies",
            description: "Additional technologies and development tools",
            skills: [
                { id: 15, name: "Version Control & Tools", level: 4, level_display: "Advanced" },
                { id: 16, name: "C++", level: 5, level_display: "Expert" },
                { id: 17, name: "RESTful APIs", level: 4, level_display: "Advanced" },
                { id: 18, name: "GraphQL", level: 3, level_display: "Intermediate" }
            ]
        }
    ];

    const navItems = [
        { name: 'Home', icon: <HomeIcon sx={{ mr: 1 }} />, path: '/' },
        { name: 'About', icon: <InfoIcon sx={{ mr: 1 }} />, path: '/about' },
        { name: 'Projects', icon: <WorkIcon sx={{ mr: 1 }} />, path: '/projects' },
        { name: 'Skills', icon: <CodeIcon sx={{ mr: 1 }} />, path: '/skills' },
        { name: 'Contact', icon: <ContactIcon sx={{ mr: 1 }} />, path: '/contact' },
    ];

    // Stats for the header - memoized to prevent unnecessary re-renders
    const skillStats = useMemo(() => [
        { number: 18, label: "Technologies", suffix: "+" },
        { number: 5, label: "Categories", suffix: "" },
        { number: 3, label: "Expert Level", suffix: "" },
    ], []);

    useEffect(() => {
        // Animate stats counting up
        const timer = setTimeout(() => {
            setAnimatedStats(skillStats.map(stat => stat.number));
        }, 500);

        return () => clearTimeout(timer);
    }, [skillStats]); // Now skillStats is properly included in dependencies

    const handleChange = (panel) => (event, newExpanded) => {
        setExpanded(newExpanded ? panel : false);
    };

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    return (
        <>
            {/* AppBar */}
            <AppBar position="fixed" sx={{
                background: theme.palette.background.paper,
                color: theme.palette.text.primary,
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
            }}>
                <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 4 } }}>
                    {/* Logo on left */}
                    <Slide direction="right" in={true} timeout={800}>
                        <Link
                            to="/"
                            style={{
                                textDecoration: 'none',
                                color: 'inherit',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px'
                            }}
                        >
                            <Avatar
                                src={logo}
                                alt="Logo"
                                sx={{
                                    width: 44,
                                    height: 44,
                                    border: `2px solid ${theme.palette.primary.main}`,
                                }}
                            />
                            <Typography variant="h6" sx={{
                                fontWeight: 700,
                                fontSize: { xs: '1.1rem', md: '1.3rem' },
                                color: theme.palette.primary.main,
                            }}>
                                Robel | Full Stack Developer
                            </Typography>
                        </Link>
                    </Slide>

                    {/* Desktop Navigation */}
                    {!isMobile && (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            {navItems.map((item, index) => (
                                <Slide
                                    key={item.name}
                                    direction="left"
                                    in={true}
                                    timeout={800 + index * 100}
                                >
                                    <Button
                                        component={Link}
                                        to={item.path}
                                        color="inherit"
                                        startIcon={React.cloneElement(item.icon, { sx: { fontSize: '1.1rem' } })}
                                        sx={{
                                            textTransform: 'none',
                                            fontWeight: item.name === 'Skills' ? 700 : 500,
                                            borderRadius: '8px',
                                            px: 2,
                                            py: 1,
                                            fontSize: '0.95rem',
                                            color: item.name === 'Skills' ? theme.palette.primary.main : theme.palette.text.primary,
                                        }}
                                    >
                                        {item.name}
                                    </Button>
                                </Slide>
                            ))}
                        </Box>
                    )}

                    {/* Mobile Navigation */}
                    {isMobile && (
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
                                <MenuIcon fontSize="large" />
                            </IconButton>
                        </Slide>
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
                            minWidth: 200,
                            borderRadius: '8px',
                            mt: 1,
                        }
                    }}
                >
                    {navItems.map((item) => (
                        <MenuItem
                            key={item.name}
                            onClick={handleMenuClose}
                            component={Link}
                            to={item.path}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                {React.cloneElement(item.icon, {
                                    sx: { color: theme.palette.primary.main, mr: 2 }
                                })}
                                <Typography variant="body1">
                                    {item.name}
                                </Typography>
                            </Box>
                        </MenuItem>
                    ))}
                </Menu>
            </AppBar>

            {/* Main Content */}
            <Box id="back-to-top-anchor" sx={{
                position: 'relative',
                background: theme.palette.background.default,
                minHeight: '100vh',
                pt: { xs: '80px', md: '100px' },
            }}>
                <Container maxWidth="lg" sx={{ py: isMobile ? 3 : 5, position: 'relative', zIndex: 1 }}>
                    {/* Hero Section */}
                    <Box sx={{
                        textAlign: 'center',
                        mb: isMobile ? 4 : 6,
                        px: isSmallMobile ? 2 : 0
                    }}>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 400,
                                background: theme => `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                textAlign: 'center',
                                mb: 1,
                                position: 'relative',
                                display: 'inline-block',
                                '&::after': {
                                    content: '""',
                                    position: 'absolute',
                                    bottom: -8,
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    width: '60%',
                                    height: 2,
                                    background: theme => `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                    borderRadius: 2,
                                },
                                animation: 'pulse 2s infinite, slideIn 1s ease-out',
                                '@keyframes pulse': {
                                    '0%': {
                                        transform: 'scale(1)',
                                        textShadow: '0 0 0 rgba(0, 0, 0, 0.1)'
                                    },
                                    '50%': {
                                        transform: 'scale(1.02)',
                                        textShadow: '0 0 20px rgba(0, 0, 0, 0.15)'
                                    },
                                    '100%': {
                                        transform: 'scale(1)',
                                        textShadow: '0 0 0 rgba(0, 0, 0, 0.1)'
                                    }
                                },
                                '@keyframes slideIn': {
                                    '0%': {
                                        opacity: 0,
                                        transform: 'translateY(-30px)'
                                    },
                                    '100%': {
                                        opacity: 1,
                                        transform: 'translateY(0)'
                                    }
                                }
                            }}
                        >
                            My Skills
                        </Typography>

                        <Slide direction="down" in={true} timeout={1200}>
                            <Typography
                                variant={isMobile ? "h4" : "h3"}
                                sx={{
                                    fontWeight: 700,
                                    color: theme.palette.primary.main,
                                    mb: 2,
                                }}
                            >
                                {/* Technical  Skills */}
                            </Typography>
                        </Slide>

                        <Slide direction="up" in={true} timeout={1800}>
                            <Typography
                                variant={isMobile ? "body1" : "h6"}
                                color="text.secondary"
                                sx={{
                                    maxWidth: '700px',
                                    mx: 'auto',
                                    lineHeight: 1.6,
                                    mb: 4
                                }}
                            >
                                A comprehensive showcase of my technical proficiency across various domains of software development, engineering, and cutting-edge technologies.
                            </Typography>
                        </Slide>

                        {/* Stats */}
                        <Grid container spacing={3} sx={{ justifyContent: 'center', mb: 4 }}>
                            {skillStats.map((stat, index) => (
                                <Grid item key={index}>
                                    <Fade in={true} timeout={2000 + index * 300}>
                                        <Box sx={{
                                            textAlign: 'center',
                                            p: 2,
                                            background: theme.palette.background.paper,
                                            borderRadius: 2,
                                            boxShadow: 2,
                                        }}>
                                            <Typography variant="h4" fontWeight={700} color="primary">
                                                {animatedStats[index]}{stat.suffix}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                                {stat.label}
                                            </Typography>
                                        </Box>
                                    </Fade>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>

                    {/* Skills Categories */}
                    <Box>
                        <Fade in={true} timeout={1500}>
                            <Typography variant="h4" fontWeight={700} sx={{
                                mb: 4,
                                textAlign: 'center',
                                color: theme.palette.text.primary,
                            }}>
                                Skill Categories
                            </Typography>
                        </Fade>

                        {categories.map((category, catIndex) => (
                            <Accordion
                                key={category.id}
                                expanded={expanded === `panel-${category.id}`}
                                onChange={handleChange(`panel-${category.id}`)}
                                sx={{
                                    mb: 2,
                                    borderRadius: '8px !important',
                                    overflow: 'hidden',
                                }}
                            >
                                <AccordionSummary
                                    expandIcon={<ExpandMore sx={{ color: theme.palette.primary.main }} />}
                                    aria-controls={`panel${category.id}-content`}
                                    id={`panel${category.id}-header`}
                                    sx={{
                                        backgroundColor: alpha(theme.palette.primary.main, 0.05),
                                        padding: 2,
                                    }}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                        <Box sx={{ mr: 2 }}>
                                            {categoryIcons[category.id]}
                                        </Box>
                                        <Box sx={{ flex: 1 }}>
                                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                                                {category.name}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {category.description}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </AccordionSummary>
                                <AccordionDetails sx={{ padding: 2 }}>
                                    <Grid container spacing={isMobile ? 2 : 3}>
                                        {category.skills.map((skill, skillIndex) => (
                                            <Grid
                                                item
                                                xs={12}
                                                sm={6}
                                                key={skill.id}
                                            >
                                                <SkillCard
                                                    skill={skill}
                                                    theme={theme}
                                                    index={skillIndex}
                                                />
                                            </Grid>
                                        ))}
                                    </Grid>
                                </AccordionDetails>
                            </Accordion>
                        ))}
                    </Box>
                </Container>

                {/* Scroll to top button */}
                <ScrollTop>
                    <Fab color="primary" size="medium" aria-label="scroll back to top">
                        <KeyboardArrowUpIcon />
                    </Fab>
                </ScrollTop>
            </Box>
        </>
    );
}