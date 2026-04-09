import React, { useState, useEffect } from 'react';
import { Box, MenuItem, Select, FormControl, InputLabel, Typography, Checkbox, FormControlLabel, TextField, Button, Dialog, DialogTitle, DialogContent, DialogActions, Grid } from '@mui/material';
import axios from 'axios';

export default function BasicInputs() {
  // --- 1. Type of Structure ---
  const [structureType, setStructureType] = useState('Highway');

  // --- 2. Project Location (Mutually Exclusive Modes) ---
  const [locationMode, setLocationMode] = useState('database'); // 'database' or 'custom'
  const [locations, setLocations] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [envData, setEnvData] = useState(null);
  const [openCustomDialog, setOpenCustomDialog] = useState(false);

  // --- 3. Geometric Details State ---
  const [span, setSpan] = useState('');
  const [spanError, setSpanError] = useState('');
  const [carriageway, setCarriageway] = useState('');
  const [carriagewayError, setCarriagewayError] = useState('');
  const [footpath, setFootpath] = useState('None');
  const [skewAngle, setSkewAngle] = useState('');
  const [skewError, setSkewError] = useState('');

  // --- 4. Additional Geometry (Pop-Up) State ---
  const [openDialog, setOpenDialog] = useState(false);
  const [girderSpacing, setGirderSpacing] = useState('');
  const [noOfGirders, setNoOfGirders] = useState('');
  const [overhang, setOverhang] = useState('');
  const [dialogError, setDialogError] = useState('');

  // --- 5. Material Inputs State ---
  const [girderGrade, setGirderGrade] = useState('E250');
  const [bracingGrade, setBracingGrade] = useState('E250');
  const [deckGrade, setDeckGrade] = useState('M25');

  // --- API Handshake ---
  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/locations/')
      .then(response => setLocations(response.data))
      .catch(error => console.error("Error fetching data:", error));
  }, []);

  const states = [...new Set(locations.map(loc => loc.state))].sort();
  const districtsInState = locations.filter(loc => loc.state === selectedState).sort((a, b) => a.district.localeCompare(b.district));

  const handleDistrictChange = (e) => {
    const dist = e.target.value;
    setSelectedDistrict(dist);
    setEnvData(locations.find(loc => loc.state === selectedState && loc.district === dist));
  };

  // --- FOSSEE Validation Rules ---
  const handleSpanChange = (e) => {
    const val = e.target.value;
    setSpan(val);
    if (val !== '' && (parseFloat(val) < 20 || parseFloat(val) > 45)) {
      setSpanError('Outside the software range.');
    } else setSpanError('');
  };

  const handleCarriagewayChange = (e) => {
    const val = e.target.value;
    setCarriageway(val);
    if (val !== '' && (parseFloat(val) < 4.25 || parseFloat(val) >= 24)) {
      setCarriagewayError('Must be >= 4.25 m and < 24 m');
    } else setCarriagewayError('');
  };

  const handleSkewChange = (e) => {
    const val = e.target.value;
    setSkewAngle(val);
    if (val !== '' && (parseFloat(val) > 15 || parseFloat(val) < -15)) {
      setSkewError('IRC 24 (2010) requires detailed analysis');
    } else setSkewError('');
  };

  // --- Pop-Up Math Logic ---
  const handleSpacingChange = (e) => {
    const space = parseFloat(e.target.value);
    setGirderSpacing(e.target.value);
    const cw = parseFloat(carriageway);
    if (cw && space && overhang) {
      const overallWidth = cw + 5;
      const girders = (overallWidth - parseFloat(overhang)) / space;
      setNoOfGirders(Math.round(girders).toString());
    }
    validateDialogRules(space, noOfGirders, overhang);
  };

  const handleOverhangChange = (e) => {
    const oh = parseFloat(e.target.value);
    setOverhang(e.target.value);
    const cw = parseFloat(carriageway);
    if (cw && girderSpacing && oh) {
      const overallWidth = cw + 5;
      const girders = (overallWidth - oh) / parseFloat(girderSpacing);
      setNoOfGirders(Math.round(girders).toString());
    }
    validateDialogRules(girderSpacing, noOfGirders, oh);
  };

  const validateDialogRules = (s, g, o) => {
    const cw = parseFloat(carriageway);
    if (!cw) return setDialogError('Please enter Carriageway Width first!');
    const overallWidth = cw + 5;
    if (parseFloat(s) >= overallWidth || parseFloat(o) >= overallWidth) {
      setDialogError('Spacing and overhang must be less than overall bridge width.');
    } else {
      setDialogError('');
    }
  };

  // Shared Styles to match FOSSEE specs
  const blueDropdownSx = { '& .MuiOutlinedInput-notchedOutline': { borderColor: '#1976d2', borderWidth: '2px' } };
  const orangeCheckboxSx = { color: '#ff9800', '&.Mui-checked': { color: '#ff9800' } };
  const yellowBtnSx = { bgcolor: '#ffc107', color: 'black', fontWeight: 'bold', textTransform: 'none', '&:hover': { bgcolor: '#e0a800' } };
  const boxBorderSx = { border: '1px solid #ccc', p: 2, mb: 3 };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      
      {/* 1. Type of Structure */}
      <Box sx={boxBorderSx}>
        <FormControl fullWidth size="small" sx={blueDropdownSx}>
          <InputLabel>Type of Structure</InputLabel>
          <Select value={structureType} label="Type of Structure" onChange={(e) => setStructureType(e.target.value)}>
            <MenuItem value="Highway">Highway</MenuItem>
            <MenuItem value="Other">Other</MenuItem>
          </Select>
        </FormControl>
        {structureType === 'Other' && (
          <Typography sx={{ color: 'purple', mt: 1 }}>Other structures not included.</Typography>
        )}
      </Box>

      {/* Wrapping the rest in a div that fades out if 'Other' is selected */}
      <Box sx={{ pointerEvents: structureType === 'Other' ? 'none' : 'auto', opacity: structureType === 'Other' ? 0.5 : 1 }}>
        
        {/* 2. Project Location */}
        <Box sx={boxBorderSx}>
          <Box sx={{ bgcolor: '#ffc107', display: 'inline-block', px: 4, py: 0.5, border: '1px solid black', mb: 2 }}>
            <Typography fontWeight="bold">Project Location</Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {/* Mode 1: Database */}
            <FormControlLabel 
              control={<Checkbox checked={locationMode === 'database'} onChange={() => setLocationMode('database')} sx={orangeCheckboxSx} />} 
              label="Enter Location Name" 
            />
            {locationMode === 'database' && (
              <Box sx={{ display: 'flex', gap: 2, ml: 4, mb: 1 }}>
                <FormControl fullWidth size="small" sx={blueDropdownSx}>
                  <InputLabel>State</InputLabel>
                  <Select value={selectedState} label="State" onChange={(e) => { setSelectedState(e.target.value); setSelectedDistrict(''); setEnvData(null); }}>
                    {states.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                  </Select>
                </FormControl>
                <FormControl fullWidth size="small" disabled={!selectedState} sx={blueDropdownSx}>
                  <InputLabel>District</InputLabel>
                  <Select value={selectedDistrict} label="District" onChange={handleDistrictChange}>
                    {districtsInState.map(d => <MenuItem key={d.district} value={d.district}>{d.district}</MenuItem>)}
                  </Select>
                </FormControl>
              </Box>
            )}

            {/* Mode 2: Custom */}
            <FormControlLabel 
              control={<Checkbox checked={locationMode === 'custom'} onChange={() => { setLocationMode('custom'); setEnvData(null); }} sx={orangeCheckboxSx} />} 
              label="Tabulate Custom Loading Parameters" 
            />
            {locationMode === 'custom' && (
              <Box sx={{ ml: 4, mb: 1 }}>
                <Button variant="contained" sx={yellowBtnSx} onClick={() => setOpenCustomDialog(true)}>
                  Open Spreadsheet Input
                </Button>
              </Box>
            )}
          </Box>

          {/* Green Output Box */}
          {envData && locationMode === 'database' && (
            <Box sx={{ border: '1px solid #4caf50', p: 2, mt: 2 }}>
              <Typography sx={{ color: '#4caf50', textDecoration: 'underline', mb: 1 }}>IRC 6 (2017) Resulting Values:</Typography>
              <Typography sx={{ color: '#4caf50' }}>Basic Wind Speed (m/sec): <b>{envData.basic_wind_speed}</b></Typography>
              <Typography sx={{ color: '#4caf50' }}>Seismic Zone & Factor: <b>Zone {envData.seismic_zone} ({envData.seismic_zone_factor})</b></Typography>
              <Typography sx={{ color: '#4caf50' }}>Shade Air Temp (°C): <b>Max {envData.max_shade_air_temp} / Min {envData.min_shade_air_temp}</b></Typography>
            </Box>
          )}
        </Box>

        {/* 3. Geometric Details */}
        <Box sx={{ ...boxBorderSx, position: 'relative' }}>
          <Typography fontWeight="bold" sx={{ textDecoration: 'underline', mb: 3 }}>Geometric Details</Typography>
          
          <Button variant="contained" sx={{ ...yellowBtnSx, position: 'absolute', top: 16, right: 16 }} onClick={() => setOpenDialog(true)}>
            Modify Additional<br/>Geometry
          </Button>

          <Grid container spacing={2}>
            <Grid item xs={8}><TextField fullWidth size="small" label="Span (m)" type="number" value={span} onChange={handleSpanChange} error={!!spanError} helperText={spanError ? <span style={{color: 'purple'}}>{spanError}</span> : ""} /></Grid>
            <Grid item xs={8}><TextField fullWidth size="small" label="Carriageway Width (m)" type="number" value={carriageway} onChange={handleCarriagewayChange} error={!!carriagewayError} helperText={carriagewayError ? <span style={{color: 'purple'}}>{carriagewayError}</span> : ""} /></Grid>
            <Grid item xs={8}>
              <FormControl fullWidth size="small" sx={blueDropdownSx}>
                <InputLabel>Footpath</InputLabel>
                <Select value={footpath} label="Footpath" onChange={(e) => setFootpath(e.target.value)}>
                  <MenuItem value="Single-sided">Single-sided</MenuItem>
                  <MenuItem value="Both">Both</MenuItem>
                  <MenuItem value="None">None</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={8}><TextField fullWidth size="small" label="Skew Angle (degrees)" type="number" value={skewAngle} onChange={handleSkewChange} error={!!skewError} helperText={skewError ? <span style={{color: 'purple'}}>{skewError}</span> : ""} /></Grid>
          </Grid>
        </Box>

        {/* 4. Material Inputs */}
        <Box sx={boxBorderSx}>
          <Typography fontWeight="bold" sx={{ textDecoration: 'underline', mb: 2 }}>Material Inputs</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormControl fullWidth size="small" sx={blueDropdownSx}>
                <InputLabel>Girder</InputLabel>
                <Select value={girderGrade} label="Girder" onChange={(e) => setGirderGrade(e.target.value)}>
                  {['E250', 'E350', 'E450'].map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth size="small" sx={blueDropdownSx}>
                <InputLabel>Cross Bracing</InputLabel>
                <Select value={bracingGrade} label="Cross Bracing" onChange={(e) => setBracingGrade(e.target.value)}>
                  {['E250', 'E350', 'E450'].map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth size="small" sx={blueDropdownSx}>
                <InputLabel>Deck</InputLabel>
                <Select value={deckGrade} label="Deck" onChange={(e) => setDeckGrade(e.target.value)}>
                  {['M25', 'M30', 'M35', 'M40', 'M45', 'M50', 'M55', 'M60'].map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

      </Box>

      {/* --- Pop-Up Dialog: Additional Geometry --- */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: '#ffc107', color: 'black', fontWeight: 'bold' }}>Modify Additional Geometry</DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          {dialogError && <Typography sx={{ color: 'purple', mb: 2, fontWeight: 'bold' }}>{dialogError}</Typography>}
          {!carriageway && <Typography sx={{ color: 'purple', mb: 2 }}>* Please enter Carriageway Width on the main screen first to calculate Overall Bridge Width.</Typography>}
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12}><TextField fullWidth size="small" label="Girder Spacing (m)" type="number" inputProps={{ step: "0.1" }} value={girderSpacing} onChange={handleSpacingChange} /></Grid>
            <Grid item xs={12}><TextField fullWidth size="small" label="No. of Girders" type="number" value={noOfGirders} onChange={(e) => setNoOfGirders(e.target.value)} /></Grid>
            <Grid item xs={12}><TextField fullWidth size="small" label="Deck Overhang Width (m)" type="number" inputProps={{ step: "0.1" }} value={overhang} onChange={handleOverhangChange} /></Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} variant="contained" sx={yellowBtnSx}>Save & Close</Button>
        </DialogActions>
      </Dialog>

      {/* --- Pop-Up Dialog: Custom Loading Parameters (Placeholder for Mode 2) --- */}
      <Dialog open={openCustomDialog} onClose={() => setOpenCustomDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: '#ffc107', color: 'black', fontWeight: 'bold' }}>Custom Loading Parameters</DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <Typography sx={{ color: 'purple', mb: 2 }}>* Spreadsheet functionality goes here. User manually inputs values.</Typography>
          <TextField fullWidth size="small" label="Basic Wind Speed (m/s)" type="number" sx={{ mb: 2 }} />
          <TextField fullWidth size="small" label="Seismic Zone Factor" type="number" sx={{ mb: 2 }} />
          <TextField fullWidth size="small" label="Max Shade Air Temp" type="number" sx={{ mb: 2 }} />
          <TextField fullWidth size="small" label="Min Shade Air Temp" type="number" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCustomDialog(false)} variant="contained" sx={yellowBtnSx}>Apply Custom Loading</Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}