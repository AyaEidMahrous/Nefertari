import { createBrowserRouter } from 'react-router';
import Root from './Root';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CollectionsPage from './pages/CollectionsPage';
import StoryPage from './pages/StoryPage';
import ContactPage from './pages/ContactPage';
import NewArrivalsPage from './pages/NewArrivalsPage';
import ShippingReturnsPage from './pages/ShippingReturnsPage';
import CareGuidePage from './pages/CareGuidePage';
import SizeGuidePage from './pages/SizeGuidePage';
import FAQPage from './pages/FAQPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: 'shop', Component: ShopPage },
      { path: 'product/:id', Component: ProductDetailPage },
      { path: 'cart', Component: CartPage },
      { path: 'collections', Component: CollectionsPage },
      { path: 'story', Component: StoryPage },
      { path: 'contact', Component: ContactPage },
      { path: 'new-arrivals', Component: NewArrivalsPage },
      { path: 'shipping-returns', Component: ShippingReturnsPage },
      { path: 'care-guide', Component: CareGuidePage },
      { path: 'size-guide', Component: SizeGuidePage },
      { path: 'faq', Component: FAQPage },
      { path: 'privacy-policy', Component: PrivacyPolicyPage },
      { path: 'terms-of-service', Component: TermsOfServicePage },
    ],
  },
]);
