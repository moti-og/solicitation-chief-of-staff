import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  Chip,
  Tabs,
  Tab,
  Paper,
  List,
  ListItem,
  ListItemButton,
  TextField,
  Switch,
  FormControlLabel,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  Avatar,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import CommentIcon from '@mui/icons-material/Comment';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import SaveIcon from '@mui/icons-material/Save';
import AddIcon from '@mui/icons-material/Add';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import NotificationsIcon from '@mui/icons-material/Notifications';
import HelpIcon from '@mui/icons-material/Help';
import SettingsIcon from '@mui/icons-material/Settings';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import RichTextEditor from '../components/RichTextEditor';
import type { DocumentSection } from '../types';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const SolicitationAuthoringPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [currentTab, setCurrentTab] = useState(1); // Document Editor tab
  const [editMode, setEditMode] = useState(true);
  const [activeSection, setActiveSection] = useState<string>('section-2');
  const [projectTitle, setProjectTitle] = useState('Untitled');
  const [exportAnchorEl, setExportAnchorEl] = useState<null | HTMLElement>(null);
  const [featuresAnchorEl, setFeaturesAnchorEl] = useState<null | HTMLElement>(null);

  const [sections, setSections] = useState<DocumentSection[]>([
    { id: 'section-1', title: 'Pricing', type: 'list_items', content: '', order: 1 },
    { id: 'section-2', title: 'test', type: 'list_items', content: '', order: 2 },
    { id: 'section-3', title: 'test', type: 'list_items', content: '', order: 3 },
    { id: 'section-4', title: 'test', type: 'list_items', content: '', order: 4 },
  ]);

  const activeSectionData = sections.find(s => s.id === activeSection);

  const handleSectionContentChange = (sectionId: string, content: string) => {
    setSections(prev => prev.map(section => 
      section.id === sectionId ? { ...section, content } : section
    ));
  };

  const handleSectionTitleChange = (sectionId: string, title: string) => {
    setSections(prev => prev.map(section => 
      section.id === sectionId ? { ...section, title } : section
    ));
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  const handleExportClick = (event: React.MouseEvent<HTMLElement>) => {
    setExportAnchorEl(event.currentTarget);
  };

  const handleExportClose = () => {
    setExportAnchorEl(null);
  };

  const handleSave = () => {
    // Save project data
    console.log('Saving project:', {
      title: projectTitle,
      sections,
    });
    // In a real app, this would call an API
    alert('Project saved successfully!');
  };

  const handleAddListItem = () => {
    if (activeSectionData) {
      const newContent = activeSectionData.content 
        ? `${activeSectionData.content}<ul><li>New list item</li></ul>`
        : '<ul><li>New list item</li></ul>';
      handleSectionContentChange(activeSection, newContent);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', bgcolor: 'background.default' }}>
      {/* Top Navigation Bar - Simplified */}
      <Paper elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', px: 2, py: 1 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Stack direction="row" alignItems="center" spacing={2}>
            <Typography variant="h6" color="primary" fontWeight={600}>
              OpenGov
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Procurement
            </Typography>
            <Stack 
              direction="row" 
              spacing={1}
              sx={{ 
                display: { xs: 'none', sm: 'flex' },
                flexWrap: 'wrap'
              }}
            >
              <Button size="small">Requests</Button>
              <Button size="small">Projects</Button>
              <Button size="small">Contracts</Button>
              <Button size="small">Vendors</Button>
              <Button size="small">Dashboards</Button>
              <Button size="small">Analytics</Button>
            </Stack>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Button variant="contained" size="small" startIcon={<AddIcon />}>
              Create
            </Button>
            <Button
              size="small"
              endIcon={<KeyboardArrowDownIcon />}
              onClick={(e) => setFeaturesAnchorEl(e.currentTarget)}
              sx={{ textTransform: 'none' }}
            >
              <CardGiftcardIcon fontSize="small" sx={{ mr: 0.5 }} />
              New Features
            </Button>
            <Menu
              anchorEl={featuresAnchorEl}
              open={Boolean(featuresAnchorEl)}
              onClose={() => setFeaturesAnchorEl(null)}
            >
              <MenuItem onClick={() => setFeaturesAnchorEl(null)}>What's New</MenuItem>
              <MenuItem onClick={() => setFeaturesAnchorEl(null)}>Release Notes</MenuItem>
            </Menu>
            <IconButton size="small">
              <CalendarTodayIcon fontSize="small" />
            </IconButton>
            <IconButton size="small">
              <NotificationsIcon fontSize="small" />
            </IconButton>
            <IconButton size="small">
              <HelpIcon fontSize="small" />
            </IconButton>
            <IconButton size="small">
              <SettingsIcon fontSize="small" />
            </IconButton>
            <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>U</Avatar>
          </Stack>
        </Stack>
      </Paper>

      {/* Project Header */}
      <Paper elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', px: 3, py: 2 }}>
        <Stack spacing={2}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => window.history.back()}
              sx={{ textTransform: 'none' }}
            >
              Main Project Page
            </Button>
          </Stack>
          
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack 
              direction={{ xs: 'column', md: 'row' }} 
              alignItems={{ xs: 'flex-start', md: 'center' }} 
              spacing={2} 
              flex={1}
            >
              <TextField
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                variant="standard"
                sx={{
                  '& .MuiInput-input': {
                    fontSize: { xs: '1.25rem', md: '1.5rem' },
                    fontWeight: 600,
                    border: 'none',
                  },
                  '& .MuiInput-underline:before': {
                    borderBottom: 'none',
                  },
                  '& .MuiInput-underline:hover:before': {
                    borderBottom: '1px solid',
                  },
                }}
              />
              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Chip label="DRAFT" size="small" color="default" />
                <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                  Template: Test Line Item
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                  Department: Procurement
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', lg: 'block' } }}>
                  Project ID: None
                </Typography>
              </Stack>
            </Stack>
            
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" startIcon={<PersonAddIcon />}>
                Invite
              </Button>
              <Button
                variant="outlined"
                startIcon={<FileDownloadIcon />}
                onClick={handleExportClick}
              >
                Export
              </Button>
              <Menu
                anchorEl={exportAnchorEl}
                open={Boolean(exportAnchorEl)}
                onClose={handleExportClose}
              >
                <MenuItem onClick={handleExportClose}>Export as PDF</MenuItem>
                <MenuItem onClick={handleExportClose}>Export as Word</MenuItem>
                <MenuItem onClick={handleExportClose}>Export as HTML</MenuItem>
              </Menu>
              <Button 
                variant="contained" 
                startIcon={<SaveIcon />} 
                color="primary"
                onClick={handleSave}
              >
                Save
              </Button>
            </Stack>
          </Stack>
        </Stack>
      </Paper>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', px: 3 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Tabs value={currentTab} onChange={handleTabChange}>
            <Tab label="Project Properties" />
            <Tab label="Document Editor" />
            <Tab label="Attachments" />
            <Tab label="Final Review Checklist" />
          </Tabs>
          <FormControlLabel
            control={
              <Switch
                checked={editMode}
                onChange={(e) => setEditMode(e.target.checked)}
                size="small"
              />
            }
            label={editMode ? 'Edit' : 'Preview'}
            sx={{ ml: 2 }}
          />
        </Stack>
      </Box>

      {/* Main Content Area */}
      <Box sx={{ flex: 1, overflow: 'hidden' }}>
        <TabPanel value={currentTab} index={0}>
          <Stack spacing={3}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Project Information</Typography>
              <Stack spacing={2} mt={2}>
                <TextField label="Project Title" value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} fullWidth />
                <TextField label="Template" value="Test Line Item" disabled fullWidth />
                <TextField label="Department" value="Procurement" disabled fullWidth />
                <TextField label="Project ID" value="None" disabled fullWidth />
              </Stack>
            </Paper>
          </Stack>
        </TabPanel>

        <TabPanel value={currentTab} index={1}>
          <Box sx={{ 
            display: 'flex', 
            height: 'calc(100vh - 300px)', 
            gap: 2,
            flexDirection: { xs: 'column', md: 'row' }
          }}>
            {/* Left Panel - Document Outline */}
            <Paper
              elevation={0}
              sx={{
                width: { xs: '100%', md: 300 },
                borderRight: { xs: 0, md: 1 },
                borderBottom: { xs: 1, md: 0 },
                borderColor: 'divider',
                display: 'flex',
                flexDirection: 'column',
                height: { xs: 'auto', md: '100%' },
                maxHeight: { xs: 200, md: 'none' },
              }}
            >
              <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Typography variant="subtitle2" fontWeight={600}>
                    Document Outline
                  </Typography>
                  <Button size="small" variant="outlined">
                    Manage Sections
                  </Button>
                </Stack>
              </Box>
              <List sx={{ flex: 1, overflow: 'auto', p: 0 }}>
                {sections.map((section) => (
                  <ListItem key={section.id} disablePadding>
                    <ListItemButton
                      selected={activeSection === section.id}
                      onClick={() => setActiveSection(section.id)}
                      sx={{
                        pl: 3,
                        '&.Mui-selected': {
                          bgcolor: 'primary.light',
                          color: 'primary.contrastText',
                          '&:hover': {
                            bgcolor: 'primary.light',
                          },
                        },
                      }}
                    >
                      <Typography variant="body2">
                        {section.order}. {section.title}
                      </Typography>
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </Paper>

            {/* Right Panel - Document Editor */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto', p: 3 }}>
              {activeSectionData && (
                <>
                  {/* Section Header */}
                  <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography variant="h5" fontWeight={600}>
                        {activeSectionData.title}
                      </Typography>
                      <IconButton size="small">
                        <HelpOutlineIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                    <Stack direction="row" spacing={2}>
                      <Button
                        size="small"
                        startIcon={<CommentIcon />}
                        sx={{ textTransform: 'none' }}
                      >
                        Add Comment
                      </Button>
                      <Button
                        size="small"
                        startIcon={<EditIcon />}
                        sx={{ textTransform: 'none' }}
                      >
                        Edit Section
                      </Button>
                    </Stack>
                  </Stack>

                  {/* Section Metadata */}
                  <Stack direction="row" spacing={2} mb={3}>
                    <Typography variant="body2" color="text.secondary">
                      Type: List Items
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Editors: Project Editors & Admins
                    </Typography>
                  </Stack>

                  {/* Content Editor */}
                  {editMode ? (
                    <Stack spacing={2}>
                      <TextField
                        label="Title"
                        value={activeSectionData.title}
                        onChange={(e) => handleSectionTitleChange(activeSection, e.target.value)}
                        fullWidth
                        variant="outlined"
                      />
                      <Box sx={{ position: 'relative' }}>
                        <RichTextEditor
                          value={activeSectionData.content}
                          onChange={(content) => handleSectionContentChange(activeSection, content)}
                          placeholder="Enter content..."
                          minHeight={400}
                        />
                        <Stack
                          direction="row"
                          spacing={1}
                          sx={{
                            position: 'absolute',
                            right: 8,
                            top: 8,
                            zIndex: 1,
                          }}
                        >
                          <IconButton size="small">
                            <CommentIcon fontSize="small" />
                          </IconButton>
                          <IconButton size="small">
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                      </Box>
                      <Button
                        variant="outlined"
                        startIcon={<AddIcon />}
                        sx={{ alignSelf: 'flex-start' }}
                        onClick={handleAddListItem}
                      >
                        Add a List Item
                      </Button>
                    </Stack>
                  ) : (
                    <Paper sx={{ p: 3, minHeight: 400 }}>
                      <Typography variant="h6" gutterBottom>
                        {activeSectionData.title}
                      </Typography>
                      <Box
                        sx={{
                          '& p': { mb: 2 },
                          '& ul, & ol': { pl: 3, mb: 2 },
                        }}
                        dangerouslySetInnerHTML={{ __html: activeSectionData.content || '<p>No content yet</p>' }}
                      />
                    </Paper>
                  )}
                </>
              )}
            </Box>
          </Box>
        </TabPanel>

        <TabPanel value={currentTab} index={2}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Attachments</Typography>
            <Typography variant="body2" color="text.secondary" mt={2}>
              No attachments yet. Use the upload button to add files.
            </Typography>
            <Button variant="outlined" startIcon={<AddIcon />} sx={{ mt: 2 }}>
              Upload Attachment
            </Button>
          </Paper>
        </TabPanel>

        <TabPanel value={currentTab} index={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Final Review Checklist</Typography>
            <Stack spacing={2} mt={2}>
              <FormControlLabel control={<Switch size="small" />} label="All sections completed" />
              <FormControlLabel control={<Switch size="small" />} label="Content reviewed" />
              <FormControlLabel control={<Switch size="small" />} label="Attachments verified" />
              <FormControlLabel control={<Switch size="small" />} label="Ready for publication" />
            </Stack>
          </Paper>
        </TabPanel>
      </Box>
    </Box>
  );
};

export default SolicitationAuthoringPage;

