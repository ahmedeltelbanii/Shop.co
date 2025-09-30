import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle';
import Navbar from './components/Navbar/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer/Footer';
import CategoryPage from './pages/CategoryPage/CategoryPage';
import HomePage from './pages/HomePage/HomePage';
import ProductPage from './pages/ProductPage/ProductPage';
import AboutPage from './pages/AboutPage/AboutPage';
import ContactUsPage from './pages/ContactUsPage/ContactUsPage';

function App()
{
    // Constants
    const collections = [
      {
          name: 'Mens Shirts',
          slug: 'mens-shirts'
      },
      {
          name: 'Mens Watches',
          slug: 'mens-watches'
      },
      {
          name: 'Womens Dresses',
          slug: 'womens-dresses'
      },
      {
          name: 'Womens Bags',
          slug: 'womens-bags'
      }
    ];
    const categories = {
      mensFashionCategories: [
          {
            name: 'Mens Shirts',
            slug: 'mens-shirts'
          },
          {
            name: 'Mens Shoes',
            slug: 'mens-shoes'
          },
          {
            name: 'Mens Watches',
            slug: 'mens-watches'
          }
        ],
      womensFashionCategories: [
        {
          name: 'Womens Bags',
          slug: 'womens-bags'
        },
        {
          name: 'Womens Dresses',
          slug: 'womens-dresses'
        },
        {
          name: 'Womens Jewellery',
          slug: 'womens-jewellery'
        },
        {
          name: 'Womens Shoes',
          slug: 'womens-shoes'
        },
        {
          name: 'Womens Watches',
          slug: 'womens-watches'
        }
      ]
    }

  // JSX
  return (
    <>
      <BrowserRouter>
        <Navbar categories={categories}/>
        {/* Start Of Routes */}
        <Routes>
          <Route path='/' element={<HomePage collections={collections}/>}/>
          <Route path='/about' element={<AboutPage />} />
          <Route path='/contact' element={<ContactUsPage />} />
          <Route path='/search' element={<CategoryPage />}/>
          <Route path='/:categorySlug'>
            <Route index element={<CategoryPage />} />
            <Route path=':id' element={<ProductPage />} />
          </Route>
        </Routes>
        {/* End Of Routes */}
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App;
