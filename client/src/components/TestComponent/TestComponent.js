import React, { useEffect,useState,useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './TestComponent.module.css';

const TestComponent = () => {
    const dispatch = useDispatch();
    //const products = useSelector(state => state.products);

    useEffect(() => {
      
      // returned function will be called on component unmount 
      return () => {
        
      }
    });

    
    return(
        <div>

        </div>
    )
}
  
export default TestComponent;