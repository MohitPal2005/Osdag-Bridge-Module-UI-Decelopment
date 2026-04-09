import React, { useState } from 'react';
import { Box, Tabs, Tab, Typography } from '@mui/material';
import bridgeImage from './Bridge Section.png';
import BasicInputs from './BasicInputs';

function App() {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#f5f5f5', p: 1, overflow: 'hidden' }}>
      
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, bgcolor: 'white', p: 1, border: '1px solid #ccc' }}>
        <Typography variant="h6" fontWeight="bold" sx={{ ml: 2, color: '#333' }}>
          Group Design
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'row', flexGrow: 1, bgcolor: 'white', border: '1px solid #ccc', overflow: 'hidden' }}>
        
        <Box sx={{ width: '40%', minWidth: '450px', borderRight: '5px solid #8bc34a', display: 'flex', flexDirection: 'column' }}>
            
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            variant="fullWidth"
            TabIndicatorProps={{ style: { display: 'none' } }}
            sx={{ minHeight: '40px', borderBottom: '1px solid #ccc' }}
          >
            <Tab 
              label="Basic Inputs" 
              sx={{ bgcolor: tabValue === 0 ? '#8bc34a' : 'white', borderRight: '1px solid #ccc', color: 'black !important', fontWeight: 'bold', minHeight: '40px', py: 0 }} 
            />
            <Tab 
              label="Additional Inputs" 
              sx={{ bgcolor: tabValue === 1 ? '#8bc34a' : 'white', color: 'black !important', fontWeight: 'bold', minHeight: '40px', py: 0 }} 
            />
          </Tabs>

          <Box sx={{ p: 2, flexGrow: 1, overflowY: 'auto' }}>
            {tabValue === 0 && <BasicInputs />}
            {tabValue === 1 && (
              <Typography sx={{ color: 'purple', fontStyle: 'italic' }}>
                (Additional Inputs tab - placeholder only per task instructions)
              </Typography>
            )}
          </Box>
        </Box>

        <Box sx={{ flexGrow: 1, bgcolor: '#333333', p: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          <Box sx={{ bgcolor: '#8bc34a', display: 'inline-block', px: 2, py: 0.5, alignSelf: 'flex-start', borderBottomRightRadius: '4px' }}>
            <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '0.9rem' }}>
              BRIDGE CROSS SECTION (For Nomenclature only)
            </Typography>
          </Box>
          
          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4, overflow: 'hidden' }}>
            <img
              src={bridgeImage}
              alt="Bridge Cross Section"
              style={{ 
                maxWidth: '100%', 
                maxHeight: '100%', 
                objectFit: 'contain', 
                backgroundColor: 'white', 
                padding: '20px',
                border: '1px solid black'
              }}
            />
          </Box>

        </Box>

      </Box>
    </Box>
  );
}

export default App;