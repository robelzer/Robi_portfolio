import React, { useState } from 'react';
import {
    Container,
    Typography,
    TextField,
    Button,
    Box,
    Grid,
    Alert,
    CircularProgress,
    Paper,
    useTheme,
    useMediaQuery,
    Fade,
    Zoom,
    AppBar,
    Toolbar,
    IconButton,
    Menu,
    MenuItem,
    Slide,
    Avatar
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
    Send as SendIcon,
    Menu as MenuIcon,
    Home as HomeIcon,
    Work as WorkIcon,
    Code as CodeIcon,
    Info as InfoIcon,
    ContactMail as ContactIcon,
    Email as EmailIcon
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
// import axios from 'axios';
import logo from '../asset/images/rova.jpg';

const StyledPaper = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(4),
    borderRadius: theme.shape.borderRadius * 2,
    boxShadow: theme.shadows[6],
    background: theme.palette.background.paper,
    transition: 'all 0.3s ease',
    [theme.breakpoints.up('sm')]: {
        padding: theme.spacing(6)
    },
    '&:hover': {
        boxShadow: theme.shadows[10]
    }
}));

const AnimatedButton = styled(Button)(({ theme }) => ({
    transition: 'all 0.3s ease',
    '&:hover': {
        transform: 'translateY(-3px)',
        boxShadow: theme.shadows[6],
    },
}));

export default function Contact() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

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

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
        if (!formData.message.trim()) newErrors.message = 'Message is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            // Create a hidden iframe to submit the form
            const iframe = document.createElement('iframe');
            iframe.style.display = 'none';
            document.body.appendChild(iframe);

            // Create a form inside the iframe
            const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
            const form = iframeDoc.createElement('form');
            form.method = 'POST';
            form.action = 'https://formsubmit.co/robelzerihun01@gmail.com';

            // Add form fields
            const addField = (name, value) => {
                const input = iframeDoc.createElement('input');
                input.type = 'hidden';
                input.name = name;
                input.value = value;
                form.appendChild(input);
            };

            addField('_subject', `Contact Form: ${formData.subject}`);
            addField('name', formData.name);
            addField('email', formData.email);
            addField('message', formData.message);
            addField('_template', 'table');
            addField('_captcha', 'false');
            addField('_next', window.location.origin + '/thank-you');

            iframeDoc.body.appendChild(form);
            form.submit();

            // Show success message to user
            setSubmitStatus({
                success: true,
                message: 'Your message has been sent successfully!'
            });

            // Clear form
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });

            // Remove iframe after a delay
            setTimeout(() => {
                document.body.removeChild(iframe);
            }, 3000);

        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus({
                success: false,
                message: 'There was an error sending your message. Please try again later.'
            });
        } finally {
            setIsSubmitting(false);
        }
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
            }}>
                <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 4 } }}>
                    {/* Logo on left */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar
                            src={logo}
                            alt="Logo"
                            sx={{
                                width: 40,
                                height: 40,
                                border: `2px solid ${theme.palette.primary.main}`,
                                boxShadow: theme.shadows[4],
                            }}
                        />
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Robel | Full Stack Developer
                        </Typography>
                    </Box>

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
                                        fontWeight: item.name === 'Contact' ? 700 : 500,
                                        borderRadius: '8px',
                                        px: 2,
                                        py: 1,
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            backgroundColor: theme.palette.action.hover,
                                            transform: 'translateY(-2px)',
                                        }
                                    }}
                                >
                                    {item.name}
                                </Button>
                            ))}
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
                </Menu>
            </AppBar>

            {/* Main Content */}
            <Container
                maxWidth="md"
                sx={{
                    py: 4,
                    pt: { xs: '80px', md: '100px' },
                    minHeight: '100vh'
                }}
            >
                <Slide in={true} direction="down" timeout={500}>
                    <Typography
                        variant={isMobile ? "h5" : "h2"}
                        gutterBottom
                        sx={{
                            fontWeight: 700,
                            textAlign: 'center',
                            mb: 4,
                            background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            py: 1,
                            letterSpacing: '0.5px'
                        }}
                    >

                        Have a project in mind?
                        <span style={{
                            color: theme.palette.primary.main,
                            fontWeight: 600,
                            textShadow: `0 0 10px ${theme.palette.primary.light}`
                        }}> I'm available for freelance work.</span>
                        Get in touch with me to discuss your project requirements.
                    </Typography>
                </Slide>

                <Zoom in={true} timeout={600}>
                    <StyledPaper elevation={3}>
                        {submitStatus && (
                            <Fade in={!!submitStatus}>
                                <Alert
                                    severity={submitStatus.success ? "success" : "error"}
                                    sx={{
                                        mb: 3,
                                        borderRadius: '12px',
                                        boxShadow: theme.shadows[2],
                                        '& .MuiAlert-icon': {
                                            fontSize: isMobile ? '1.5rem' : '2rem'
                                        }
                                    }}
                                >
                                    <Typography variant={isMobile ? "body1" : "h6"}>
                                        {submitStatus.message}
                                    </Typography>
                                </Alert>
                            </Fade>
                        )}

                        <Box component="form" onSubmit={handleSubmit} noValidate>
                            <Grid container spacing={3}>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Your Name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        error={!!errors.name}
                                        helperText={errors.name}
                                        variant="outlined"
                                        InputProps={{
                                            sx: {
                                                borderRadius: 2,
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    boxShadow: theme.shadows[2]
                                                }
                                            }
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Your Email"
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        error={!!errors.email}
                                        helperText={errors.email}
                                        variant="outlined"
                                        InputProps={{
                                            sx: {
                                                borderRadius: 2,
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    boxShadow: theme.shadows[2]
                                                }
                                            }
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        error={!!errors.subject}
                                        helperText={errors.subject}
                                        variant="outlined"
                                        InputProps={{
                                            sx: {
                                                borderRadius: 2,
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    boxShadow: theme.shadows[2]
                                                }
                                            }
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Your Message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        error={!!errors.message}
                                        helperText={errors.message}
                                        variant="outlined"
                                        multiline
                                        rows={4}
                                        InputProps={{
                                            sx: {
                                                borderRadius: 2,
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    boxShadow: theme.shadows[2]
                                                }
                                            }
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                        <AnimatedButton
                                            type="submit"
                                            variant="contained"
                                            color="primary"
                                            size="large"
                                            disabled={isSubmitting}
                                            endIcon={!isSubmitting && <SendIcon />}
                                            sx={{
                                                px: 4,
                                                py: 1.5,
                                                fontSize: '1rem',
                                                fontWeight: 600,
                                                borderRadius: '12px',
                                                minWidth: 200
                                            }}
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <CircularProgress
                                                        size={24}
                                                        sx={{
                                                            mr: 1,
                                                            color: 'inherit'
                                                        }}
                                                    />
                                                    Sending...
                                                </>
                                            ) : (
                                                'Submit'
                                            )}
                                        </AnimatedButton>
                                    </Box>
                                </Grid>
                            </Grid>
                        </Box>
                    </StyledPaper>
                </Zoom>

                <Fade in={true} timeout={800}>
                    <Box sx={{
                        mt: 4,
                        textAlign: 'center',
                        transition: 'all 0.3s ease'
                    }}>
                        <Typography
                            variant={isMobile ? "body1" : "h6"}
                            sx={{
                                mb: 2,
                                color: theme.palette.text.secondary
                            }}
                        >
                            Prefer to email directly?
                        </Typography>
                        <Button
                            href="mailto:robelzerihun01@gmail.com"
                            variant="outlined"
                            color="primary"
                            startIcon={<EmailIcon />}
                            sx={{
                                borderRadius: '50px',
                                px: 4,
                                py: 1.5,
                                '&:hover': {
                                    transform: 'translateY(-2px)',
                                    boxShadow: theme.shadows[2]
                                },
                                transition: 'all 0.3s ease'
                            }}
                        >
                            Email Me Directly
                        </Button>
                    </Box>
                </Fade>
            </Container>
        </>
    );
}