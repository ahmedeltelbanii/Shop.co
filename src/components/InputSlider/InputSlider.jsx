import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import { styled } from '@mui/material/styles';

// Value Label Styles
const StyledSlider = styled(Slider)({
        '& .MuiSlider-valueLabel': {
            top: 48,
            background: 'none',
            fontWeight: 700,
            color: '#000',
        }
});

function InputSlider()
{
    // Constants
    const minDistance = 20;

    // States
    let [value , setValue] = useState([10, 100]);

    // Functions
    let handleChange = (event,newValue,activeThumb) => {
        if(activeThumb === 0)
        {
            setValue([Math.min(newValue[0], value[1] - minDistance), value[1]]);
        }
        else
        {
            setValue([value[0], Math.max(newValue[1], value[0] + minDistance)]);
        }
    };

    // JSX
    return (
        <>
            {/* Input Slider */}
            <Box width={"90%"} margin={"auto"} paddingBottom={"10px"}>
                <StyledSlider
                    min={10}
                    max={100}
                    value={value}
                    onChange={handleChange}
                    disableSwap
                    color='black'
                    valueLabelDisplay="on"
                    valueLabelFormat={(value) => `$${value}`}
                />
            </Box>
        </>
    )
}

export default InputSlider;