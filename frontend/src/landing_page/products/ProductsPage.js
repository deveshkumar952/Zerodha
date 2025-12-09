import React from 'react'
import Navbar from '../../Navbar'
import Hero from '../about/Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe';
import Footer from '../../Footer'

function ProductsPage() {
    return ( 
        <>
        <Navbar></Navbar>
        <Hero></Hero>
        <LeftSection></LeftSection>
        <RightSection></RightSection>
        <Universe></Universe>
        <Footer></Footer>
        </>
     );
}

export default ProductsPage;