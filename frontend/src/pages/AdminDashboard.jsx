import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Layers, 
  Package, 
  Scroll, 
  Settings, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit3, 
  MessageCircle, 
  Mail, 
  Upload, 
  Save, 
  X, 
  ExternalLink, 
  Clock, 
  GripVertical,
  Star,
  ArrowLeft,
  ArrowRight,
  User,
  ShieldCheck,
  KeyRound,
  UserPlus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function AdminDashboard({ onSettingsUpdated }) {
  const { user, refreshSession, logout, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview'); // overview, products, categories, enquiries, settings, account
  const [stats, setStats] = useState({ total: 0, new: 0, contacted: 0, closed: 0 });
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [settingsData, setSettingsData] = useState({
    businessName: '',
    brandName: '',
    registeredAddress: '',
    email: '',
    phoneNumber: '',
    whatsappNumber: '',
    gstNumber: '',
    workingHours: '',
    aboutSummary: '',
    ownerName: 'Vijay Shankar Verma',
    ownerPhotoUrl: ''
  });

  const [loading, setLoading] = useState(true);
  const [actionSuccess, setActionSuccess] = useState('');
  const [actionError, setActionError] = useState('');

  // Product Modals state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [draggedImageIdx, setDraggedImageIdx] = useState(null);
  const [dragOverImageIdx, setDragOverImageIdx] = useState(null);

  const [productForm, setProductForm] = useState({
    name: '',
    slug: '',
    categoryId: '',
    shortTagline: '',
    description: '',
    materialType: '',
    gradeType: '',
    hasMetalCutter: false,
    foodGrade: true,
    featured: false,
    active: true,
    displayOrder: 0,
    variants: [],
    images: []
  });

  // Category Modal
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [categoryForm, setCategoryForm] = useState({ id: null, name: '', slug: '', description: '', active: true, displayOrder: 0 });

  // Account & Access Management state
  const [users, setUsers] = useState([]);
  const [usersForbidden, setUsersForbidden] = useState(false);
  const [credForm, setCredForm] = useState({
    currentPassword: '',
    newUsername: '',
    newEmail: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [newUserForm, setNewUserForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'ROLE_STAFF'
  });
  const [resetPwTarget, setResetPwTarget] = useState(null);
  const [resetPwValue, setResetPwValue] = useState('');

  useEffect(() => {
    if (user?.username && !credForm.newUsername) {
      setCredForm((prev) => ({ ...prev, newUsername: user.username }));
    }
  }, [user]);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, authLoading, navigate]);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [prodRes, catRes, enqRes, statsRes, setRes] = await Promise.all([
        api.get('/admin/products'),
        api.get('/admin/categories'),
        api.get('/admin/enquiries'),
        api.get('/admin/enquiries/stats'),
        api.get('/admin/settings')
      ]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
      setEnquiries(enqRes.data);
      setStats(statsRes.data);
      setSettingsData({
        ...setRes.data,
        ownerName: setRes.data?.ownerName || 'Vijay Shankar Verma',
        ownerPhotoUrl: setRes.data?.ownerPhotoUrl || ''
      });
      try {
        const usersRes = await api.get('/admin/users');
        setUsers(usersRes.data || []);
        setUsersForbidden(false);
      } catch (uErr) {
        if (uErr.response?.status === 403) {
          setUsersForbidden(true);
        }
      }
    } catch (err) {
      console.error('Failed to load admin data:', err);
      setActionError('Failed to synchronize admin data from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated]);

  const showNotification = (msg, isErr = false) => {
    if (isErr) {
      setActionError(msg);
      setTimeout(() => setActionError(''), 4000);
    } else {
      setActionSuccess(msg);
      setTimeout(() => setActionSuccess(''), 4000);
    }
  };

  // Helper to normalize sortOrder (1..N) & primaryImage after reorder/remove
  const normalizeImages = (imgs, explicitPrimaryIndex = null) => {
    return imgs.map((img, idx) => ({
      ...img,
      sortOrder: idx + 1,
      primaryImage: explicitPrimaryIndex !== null ? idx === explicitPrimaryIndex : idx === 0
    }));
  };

  // Product Actions
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      slug: '',
      categoryId: categories.length > 0 ? categories[0].id : '',
      shortTagline: '',
      description: '',
      materialType: 'Food Grade Aluminium',
      gradeType: 'Extra Hygiene Food Grade',
      hasMetalCutter: false,
      foodGrade: true,
      featured: false,
      active: true,
      displayOrder: products.length + 1,
      variants: [{ variantName: 'Standard Pack', sku: '', rollLength: '', rollWidth: '300 mm', thicknessMicrons: '11 Microns', netWeight: '', grossWeight: '', boxPetiRolls: '', bulkPackagingInfo: '' }],
      images: []
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod) => {
    setEditingProduct(prod);
    const sortedImgs = prod.images
      ? [...JSON.parse(JSON.stringify(prod.images))].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
      : [];
    setProductForm({
      id: prod.id,
      name: prod.name,
      slug: prod.slug,
      categoryId: prod.categoryId,
      shortTagline: prod.shortTagline || '',
      description: prod.description || '',
      materialType: prod.materialType || '',
      gradeType: prod.gradeType || '',
      hasMetalCutter: prod.hasMetalCutter || false,
      foodGrade: prod.foodGrade !== false,
      featured: prod.featured || false,
      active: prod.active !== false,
      displayOrder: prod.displayOrder || 0,
      variants: prod.variants ? JSON.parse(JSON.stringify(prod.variants)) : [],
      images: sortedImgs
    });
    setIsProductModalOpen(true);
  };

  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      await api.delete(`/admin/products/${id}`);
      showNotification(`Product "${name}" deleted.`);
      loadAllData();
    } catch (err) {
      showNotification('Failed to delete product', true);
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...productForm,
        images: productForm.images.map((img, idx) => ({
          ...img,
          sortOrder: idx + 1,
          primaryImage: idx === 0
        }))
      };

      if (editingProduct) {
        await api.put(`/admin/products/${editingProduct.id}`, payload);
        showNotification('Product updated successfully!');
      } else {
        await api.post('/admin/products', payload);
        showNotification('New product added to catalogue!');
      }
      setIsProductModalOpen(false);
      loadAllData();
    } catch (err) {
      showNotification(err.response?.data?.message || 'Failed to save product', true);
    }
  };

  // Image Upload helper (Product)
  const handleImageFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    try {
      const uploadedList = [];
      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        const res = await api.post('/admin/media/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        uploadedList.push(res.data.url);
      }

      setProductForm(prev => {
        const combined = [
          ...prev.images,
          ...uploadedList.map((url) => ({
            imageUrl: url,
            altText: prev.name || 'Wrap Expert Product',
            primaryImage: false,
            sortOrder: 0
          }))
        ];
        return {
          ...prev,
          images: normalizeImages(combined)
        };
      });
      showNotification(`${uploadedList.length} image(s) uploaded! Drag tiles to reorder.`);
    } catch (err) {
      showNotification('Failed to upload image file', true);
    } finally {
      e.target.value = '';
    }
  };

  // Drag-and-Drop Image Reorder Handlers
  const handleImageDragStart = (idx) => {
    setDraggedImageIdx(idx);
  };

  const handleImageDragOver = (e, idx) => {
    e.preventDefault();
    if (dragOverImageIdx !== idx) {
      setDragOverImageIdx(idx);
    }
  };

  const handleImageDrop = (targetIdx) => {
    if (draggedImageIdx === null || draggedImageIdx === targetIdx) {
      setDraggedImageIdx(null);
      setDragOverImageIdx(null);
      return;
    }

    setProductForm(prev => {
      const reordered = [...prev.images];
      const [moved] = reordered.splice(draggedImageIdx, 1);
      reordered.splice(targetIdx, 0, moved);
      return {
        ...prev,
        images: normalizeImages(reordered)
      };
    });

    setDraggedImageIdx(null);
    setDragOverImageIdx(null);
  };

  const handleMoveImage = (fromIdx, toIdx) => {
    if (toIdx < 0 || toIdx >= productForm.images.length) return;
    setProductForm(prev => {
      const reordered = [...prev.images];
      const [moved] = reordered.splice(fromIdx, 1);
      reordered.splice(toIdx, 0, moved);
      return {
        ...prev,
        images: normalizeImages(reordered)
      };
    });
  };

  const handleSetAsCover = (idx) => {
    if (idx === 0) return;
    handleMoveImage(idx, 0);
  };

  const handleRemoveImage = (idx) => {
    setProductForm(prev => {
      const remaining = prev.images.filter((_, i) => i !== idx);
      return {
        ...prev,
        images: normalizeImages(remaining)
      };
    });
  };

  // Owner Passport Photo Upload helper
  const handleOwnerPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.post('/admin/media/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSettingsData(prev => ({ ...prev, ownerPhotoUrl: res.data.url }));
      showNotification('Owner passport photo uploaded! Click "Save Business Information" to publish.');
    } catch (err) {
      showNotification('Failed to upload owner photo', true);
    } finally {
      e.target.value = '';
    }
  };

  // Variant helper
  const addVariantField = () => {
    setProductForm(prev => ({
      ...prev,
      variants: [
        ...prev.variants,
        { variantName: 'New Variant', sku: '', rollLength: '', rollWidth: '', thicknessMicrons: '', netWeight: '', grossWeight: '', boxPetiRolls: '', bulkPackagingInfo: '' }
      ]
    }));
  };

  const removeVariantField = (idx) => {
    setProductForm(prev => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== idx)
    }));
  };

  // Category Actions
  const handleOpenAddCategory = () => {
    setCategoryForm({ id: null, name: '', slug: '', description: '', active: true, displayOrder: categories.length + 1 });
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    try {
      if (categoryForm.id) {
        await api.put(`/admin/categories/${categoryForm.id}`, categoryForm);
        showNotification('Category updated!');
      } else {
        await api.post('/admin/categories', categoryForm);
        showNotification('Category created!');
      }
      setIsCategoryModalOpen(false);
      loadAllData();
    } catch (err) {
      showNotification(err.response?.data?.message || 'Failed to save category', true);
    }
  };

  const handleDeleteCategory = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      await api.delete(`/admin/categories/${id}`);
      showNotification(`Category "${name}" deleted.`);
      loadAllData();
    } catch (err) {
      showNotification('Failed to delete category', true);
    }
  };

  // Enquiry status change
  const handleUpdateEnquiryStatus = async (id, status) => {
    try {
      await api.patch(`/admin/enquiries/${id}`, { status });
      showNotification(`Enquiry marked as ${status}`);
      loadAllData();
    } catch (err) {
      showNotification('Failed to update status', true);
    }
  };

  // Save Settings
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/admin/settings', settingsData);
      setSettingsData(res.data);
      if (onSettingsUpdated) onSettingsUpdated(res.data);
      showNotification('Business, Owner Profile & Contact Information saved!');
    } catch (err) {
      showNotification('Failed to save settings', true);
    }
  };

  // Account & Access handlers
  const handleUpdateCredentials = async (e) => {
    e.preventDefault();
    if (credForm.newPassword && credForm.newPassword !== credForm.confirmPassword) {
      showNotification('New password and confirmation do not match.', true);
      return;
    }
    try {
      const res = await api.put('/admin/users/me/credentials', {
        currentPassword: credForm.currentPassword,
        newUsername: credForm.newUsername?.trim() || null,
        newEmail: credForm.newEmail?.trim() || null,
        newPassword: credForm.newPassword || null
      });
      refreshSession(res.data);
      setCredForm({
        currentPassword: '',
        newUsername: res.data.username || '',
        newEmail: res.data.email || '',
        newPassword: '',
        confirmPassword: ''
      });
      showNotification('Login credentials updated and active session refreshed!');
      loadAllData();
    } catch (err) {
      showNotification(err.response?.data?.message || err.response?.data?.error || 'Failed to update credentials', true);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/users', newUserForm);
      showNotification(`Login account "${newUserForm.username}" created!`);
      setNewUserForm({ username: '', email: '', password: '', role: 'ROLE_STAFF' });
      loadAllData();
    } catch (err) {
      showNotification(err.response?.data?.message || err.response?.data?.error || 'Failed to create account', true);
    }
  };

  const handleToggleUser = async (u) => {
    try {
      await api.patch(`/admin/users/${u.id}/toggle`);
      showNotification(`Account "${u.username}" status updated.`);
      loadAllData();
    } catch (err) {
      showNotification(err.response?.data?.message || 'Cannot update account status', true);
    }
  };

  const handleResetUserPassword = async (e) => {
    e.preventDefault();
    if (!resetPwTarget || !resetPwValue) return;
    try {
      await api.put(`/admin/users/${resetPwTarget.id}/reset-password`, { newPassword: resetPwValue });
      showNotification(`Password reset for "${resetPwTarget.username}".`);
      setResetPwTarget(null);
      setResetPwValue('');
    } catch (err) {
      showNotification(err.response?.data?.message || 'Failed to reset password', true);
    }
  };

  const handleDeleteUser = async (u) => {
    if (!window.confirm(`Permanently delete login account "${u.username}"?`)) return;
    try {
      await api.delete(`/admin/users/${u.id}`);
      showNotification(`Account "${u.username}" removed.`);
      loadAllData();
    } catch (err) {
      showNotification(err.response?.data?.message || 'Failed to delete account', true);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#2D2724] flex flex-col">
      
      {/* Top Navbar */}
      <header className="bg-[#FFFDF9] border-b border-[#E3DBD0] px-4 sm:px-8 py-4 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <div className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="Wrap Expert" 
            className="h-10 w-auto object-contain" 
          />
          <div>
            <h1 className="text-base font-black text-[#2D2724] flex items-center gap-2">
              Wrap Expert® Admin
              <span className="text-[10px] bg-[#F3ECE3] text-[#8C6040] border border-[#E4D6C5] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
                Management Console
              </span>
            </h1>
            <p className="text-[11px] text-[#7D7369]">VS Expert Manufacturers</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#5C534B] hover:text-[#2D2724] bg-[#F3EDE2] hover:bg-[#EAE1D3] border border-[#DFD6C7] rounded-xl transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Website</span>
          </Link>

          <button
            onClick={logout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#8E3E33] hover:text-[#FFFDF9] bg-[#F9ECEA] hover:bg-[#8E3E33] rounded-xl transition-colors border border-[#E5C5BF]"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Notifications Toast */}
      {actionSuccess && (
        <div className="bg-[#4E614D] text-[#FFFDF9] text-xs font-semibold py-2.5 px-4 text-center sticky top-[73px] z-40 shadow-sm">
          {actionSuccess}
        </div>
      )}
      {actionError && (
        <div className="bg-[#8E3E33] text-[#FFFDF9] text-xs font-semibold py-2.5 px-4 text-center sticky top-[73px] z-40 shadow-sm">
          {actionError}
        </div>
      )}

      {/* Body Layout */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Sidebar Nav - Warm Sand Surface */}
        <aside className="w-full md:w-64 bg-[#F3EDE2] border-r border-[#E3DBD0] p-4 shrink-0 space-y-1.5">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'overview'
                ? 'bg-[#3D352E] text-[#FFFDF9] shadow-xs'
                : 'text-[#5C534B] hover:bg-[#EAE1D3] hover:text-[#2D2724]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Layers className="w-4 h-4" /> Overview Dashboard
            </span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'products'
                ? 'bg-[#3D352E] text-[#FFFDF9] shadow-xs'
                : 'text-[#5C534B] hover:bg-[#EAE1D3] hover:text-[#2D2724]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Package className="w-4 h-4" /> Products Catalogue
            </span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
              activeTab === 'products' ? 'bg-white/20 text-white' : 'bg-[#FFFDF9] text-[#675E55] border border-[#DFD6C7]'
            }`}>
              {products.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'categories'
                ? 'bg-[#3D352E] text-[#FFFDF9] shadow-xs'
                : 'text-[#5C534B] hover:bg-[#EAE1D3] hover:text-[#2D2724]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Scroll className="w-4 h-4" /> Categories
            </span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
              activeTab === 'categories' ? 'bg-white/20 text-white' : 'bg-[#FFFDF9] text-[#675E55] border border-[#DFD6C7]'
            }`}>
              {categories.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('enquiries')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'enquiries'
                ? 'bg-[#3D352E] text-[#FFFDF9] shadow-xs'
                : 'text-[#5C534B] hover:bg-[#EAE1D3] hover:text-[#2D2724]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Mail className="w-4 h-4" /> B2B Leads &amp; Quotes
            </span>
            {stats.new > 0 && (
              <span className="text-[10px] bg-[#A47551] text-[#FFFDF9] font-bold px-2 py-0.5 rounded-full">
                {stats.new} NEW
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'settings'
                ? 'bg-[#3D352E] text-[#FFFDF9] shadow-xs'
                : 'text-[#5C534B] hover:bg-[#EAE1D3] hover:text-[#2D2724]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Settings className="w-4 h-4" /> Business &amp; Owner Info
            </span>
          </button>

          <button
            onClick={() => setActiveTab('account')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'account'
                ? 'bg-[#3D352E] text-[#FFFDF9] shadow-xs'
                : 'text-[#5C534B] hover:bg-[#EAE1D3] hover:text-[#2D2724]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4" /> Account &amp; Access
            </span>
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 sm:p-8 max-w-7xl">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h2 className="font-editorial text-3xl font-bold text-[#2B2522]">Dashboard Overview</h2>
                <p className="text-xs text-[#675E55] mt-1">
                  Commercial manufacturing catalogue metrics and incoming B2B wholesale quotation requests.
                </p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#DFD6C7] shadow-xs">
                  <span className="text-xs text-[#7D7369] block">Total Active Products</span>
                  <div className="text-2xl font-black text-[#2D2724] mt-1">{products.length}</div>
                  <span className="text-[11px] text-[#8C6040] mt-2 block font-semibold">Aluminium Foil &amp; Butter Paper</span>
                </div>

                <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#DFD6C7] shadow-xs">
                  <span className="text-xs text-[#7D7369] block">Total Inquiries Received</span>
                  <div className="text-2xl font-black text-[#2D2724] mt-1">{stats.total || enquiries.length}</div>
                  <span className="text-[11px] text-[#7D7369] mt-2 block">All-time B2B Leads</span>
                </div>

                <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#E4D6C5] shadow-xs">
                  <span className="text-xs text-[#7D7369] block">New Pending Leads</span>
                  <div className="text-2xl font-black text-[#8C6040] mt-1">{stats.new || 0}</div>
                  <span className="text-[11px] text-[#8C6040] mt-2 block">Awaiting Sales Followup</span>
                </div>

                <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#D7DFD5] shadow-xs">
                  <span className="text-xs text-[#7D7369] block">Contacted / Closed</span>
                  <div className="text-2xl font-black text-[#4E614D] mt-1">{(stats.contacted || 0) + (stats.closed || 0)}</div>
                  <span className="text-[11px] text-[#4E614D] mt-2 block">Deals in Pipeline</span>
                </div>
              </div>

              {/* Recent Enquiries Preview */}
              <div className="bg-[#FFFDF9] rounded-2xl border border-[#DFD6C7] p-6 space-y-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#2D2724]">Recent Customer Enquiries</h3>
                  <button
                    onClick={() => setActiveTab('enquiries')}
                    className="text-xs font-semibold text-[#8C6040] hover:underline"
                  >
                    View All ({enquiries.length})
                  </button>
                </div>

                {enquiries.length === 0 ? (
                  <p className="text-xs text-[#8A7F74] py-4 text-center">No inquiries received yet.</p>
                ) : (
                  <div className="space-y-3">
                    {enquiries.slice(0, 5).map((e) => (
                      <div key={e.id} className="p-3.5 bg-[#FBF8F3] rounded-xl border border-[#E3DBD0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                        <div>
                          <div className="flex items-center gap-2">
                            <strong className="text-[#2D2724] font-semibold">{e.customerName}</strong>
                            {e.businessName && <span className="text-[#7D7369]">({e.businessName})</span>}
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              e.status === 'NEW'
                                ? 'bg-[#F3ECE3] text-[#8C6040] border border-[#E4D6C5]'
                                : 'bg-[#EDF1EC] text-[#4E614D] border border-[#D7DFD5]'
                            }`}>
                              {e.status}
                            </span>
                          </div>
                          <p className="text-[#675E55] mt-0.5">
                            Product: <span className="text-[#2D2724] font-medium">{e.productName}</span> • Qty: {e.estimatedQuantity || 'Not specified'}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={`https://wa.me/${e.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${e.customerName}, this is VS Expert Manufacturers responding to your inquiry for ${e.productName}.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 bg-[#4E614D] hover:bg-[#3D4D3C] text-[#FFFDF9] rounded-lg text-xs font-semibold flex items-center gap-1"
                          >
                            <MessageCircle className="w-3 h-3" /> WhatsApp
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="font-editorial text-3xl font-bold text-[#2B2522]">Product Catalogue Management</h2>
                  <p className="text-xs text-[#675E55] mt-1">
                    Add, edit, drag-and-drop image order, and configure variants for aluminium foil and butter paper lines.
                  </p>
                </div>
                <button
                  onClick={handleOpenAddProduct}
                  className="px-4 py-2.5 bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all"
                >
                  <Plus className="w-4 h-4" /> Add New Product
                </button>
              </div>

              {/* Products Table */}
              <div className="bg-[#FFFDF9] rounded-2xl border border-[#DFD6C7] overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F3EDE2] border-b border-[#DFD6C7] text-[#5C534B] uppercase font-semibold">
                      <tr>
                        <th className="py-3 px-4">Cover</th>
                        <th className="py-3 px-4">Product Name</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Specs &amp; Variants</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE8DC]">
                      {products.map((p) => {
                        const img = p.primaryImageUrl || (p.images && p.images[0]?.imageUrl);
                        return (
                          <tr key={p.id} className="hover:bg-[#FAF6EF] transition-colors">
                            <td className="py-3 px-4">
                              <div className="w-12 h-12 rounded-xl bg-[#F3EDE2] border border-[#E2D9CB] overflow-hidden p-1">
                                <img src={img || '/products/foil-1kg-gross/foil-1kg-gross-1.png'} alt={p.name} className="w-full h-full object-contain rounded" />
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-bold text-[#2D2724] text-sm">{p.name}</div>
                              <span className="text-[11px] text-[#7D7369] line-clamp-1">{p.shortTagline}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2.5 py-0.5 rounded-full bg-[#F3EDE2] border border-[#E2D9CB] text-[#5C534B] font-medium">
                                {p.categoryName}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-[#2D2724] block font-mono">
                                {p.variants?.length || 0} Variant(s) • {p.images?.length || 0} Image(s)
                              </span>
                              <span className="text-[10px] text-[#7D7369]">
                                {p.variants?.[0]?.thicknessMicrons || p.variants?.[0]?.rollLength || ''}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                p.active
                                  ? 'bg-[#EDF1EC] text-[#4E614D] border border-[#D7DFD5]'
                                  : 'bg-[#F9ECEA] text-[#8E3E33] border border-[#E5C5BF]'
                              }`}>
                                {p.active ? 'ACTIVE' : 'INACTIVE'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  onClick={() => handleOpenEditProduct(p)}
                                  className="p-2 bg-[#F3EDE2] hover:bg-[#EAE1D3] text-[#2D2724] border border-[#DFD6C7] rounded-lg transition-colors"
                                  title="Edit Product & Reorder Images"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteProduct(p.id, p.name)}
                                  className="p-2 bg-[#F9ECEA] hover:bg-[#8E3E33] text-[#8E3E33] hover:text-white border border-[#E5C5BF] rounded-lg transition-colors"
                                  title="Delete Product"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-editorial text-3xl font-bold text-[#2B2522]">Category Management</h2>
                  <p className="text-xs text-[#675E55] mt-1">Organize packaging classifications.</p>
                </div>
                <button
                  onClick={handleOpenAddCategory}
                  className="px-4 py-2.5 bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Category
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categories.map((c) => (
                  <div key={c.id} className="bg-[#FFFDF9] p-6 rounded-2xl border border-[#DFD6C7] space-y-3 shadow-xs">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-[#2D2724] text-base">{c.name}</h3>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => { setCategoryForm(c); setIsCategoryModalOpen(true); }}
                          className="p-1.5 bg-[#F3EDE2] text-[#2D2724] hover:bg-[#EAE1D3] border border-[#DFD6C7] rounded-lg"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteCategory(c.id, c.name)}
                          className="p-1.5 bg-[#F9ECEA] text-[#8E3E33] hover:bg-[#8E3E33] hover:text-white border border-[#E5C5BF] rounded-lg"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-[#675E55] leading-relaxed">{c.description}</p>
                    <div className="pt-2 flex items-center justify-between text-[11px] text-[#7D7369] border-t border-[#EFE8DC]">
                      <span>Slug: <code className="text-[#5C534B]">{c.slug}</code></span>
                      <span className="text-[#8C6040] font-semibold">{c.productCount || 0} Products</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: ENQUIRIES */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="font-editorial text-3xl font-bold text-[#2B2522]">B2B Wholesale Enquiries</h2>
                  <p className="text-xs text-[#675E55] mt-1">Incoming quotation requests from restaurants and wholesalers.</p>
                </div>
                <div className="text-xs text-[#675E55]">
                  Total Leads: <strong className="text-[#2D2724]">{enquiries.length}</strong>
                </div>
              </div>

              <div className="space-y-4">
                {enquiries.length === 0 ? (
                  <div className="p-12 text-center text-[#8A7F74] bg-[#FFFDF9] rounded-2xl border border-[#DFD6C7]">
                    No inquiries recorded yet.
                  </div>
                ) : (
                  enquiries.map((e) => (
                    <div key={e.id} className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#DFD6C7] space-y-4 shadow-xs">
                      
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#EFE8DC] pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-[#2D2724] text-base">{e.customerName}</h3>
                            {e.businessName && (
                              <span className="text-xs text-[#7D7369]">({e.businessName})</span>
                            )}
                          </div>
                          <span className="text-[11px] text-[#8A7F74] flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3" /> Submitted: {e.createdAt ? new Date(e.createdAt).toLocaleString() : 'Recent'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={e.status}
                            onChange={(ev) => handleUpdateEnquiryStatus(e.id, ev.target.value)}
                            className="bg-[#F3EDE2] border border-[#DFD6C7] text-xs text-[#2D2724] font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none"
                          >
                            <option value="NEW">Status: NEW</option>
                            <option value="CONTACTED">Status: CONTACTED</option>
                            <option value="QUOTED">Status: QUOTED</option>
                            <option value="CLOSED">Status: CLOSED</option>
                          </select>

                          <a
                            href={`https://wa.me/${e.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${e.customerName}, this is VS Expert Manufacturers regarding your quotation for ${e.productName}.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 bg-[#4E614D] hover:bg-[#3D4D3C] text-[#FFFDF9] rounded-lg text-xs font-semibold flex items-center gap-1"
                          >
                            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                          </a>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div>
                          <span className="text-[#8A7F74] block">Phone / Mobile</span>
                          <a href={`tel:${e.phone}`} className="text-[#8C6040] font-semibold hover:underline">{e.phone}</a>
                        </div>
                        <div>
                          <span className="text-[#8A7F74] block">Email</span>
                          <span className="text-[#2D2724]">{e.email || '—'}</span>
                        </div>
                        <div>
                          <span className="text-[#8A7F74] block">Location</span>
                          <span className="text-[#2D2724]">{e.cityState || '—'}</span>
                        </div>
                      </div>

                      <div className="p-3 bg-[#F3EDE2] rounded-xl border border-[#E2D9CB] text-xs">
                        <span className="text-[#7D7369] block font-semibold mb-1">Inquiry Specs:</span>
                        <div className="text-[#2D2724] font-medium">
                          Product: <strong>{e.productName}</strong> {e.variantName ? `(${e.variantName})` : ''}
                        </div>
                        {e.estimatedQuantity && (
                          <div className="text-[#8C6040] font-semibold mt-0.5">Estimated Quantity: {e.estimatedQuantity}</div>
                        )}
                        {e.message && (
                          <p className="text-[#5C534B] mt-2 italic bg-[#FFFDF9] p-2.5 rounded-lg border border-[#E3DBD0]">
                            "{e.message}"
                          </p>
                        )}
                      </div>

                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 5: BUSINESS SETTINGS & OWNER PASSPORT PHOTO */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h2 className="font-editorial text-3xl font-bold text-[#2B2522]">Business &amp; Founder Profile</h2>
                <p className="text-xs text-[#675E55] mt-1">
                  Update owner passport photo, registered office, official phone, WhatsApp number, and emails shown across the public site.
                </p>
              </div>

              <form onSubmit={handleSaveSettings} className="bg-[#FFFDF9] p-6 sm:p-8 rounded-2xl border border-[#DFD6C7] shadow-xs space-y-6">
                
                {/* Owner Profile & Passport Photo Upload Card */}
                <div className="bg-[#F3EDE2] border border-[#E2D9CB] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C6040]">
                    <User className="w-4 h-4" /> Founder &amp; Proprietor (Displayed on About Us Page)
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                    {/* Passport-size Frame Preview */}
                    <div className="w-24 h-28 rounded-2xl bg-[#FFFDF9] border-2 border-[#CBBBA7] overflow-hidden shrink-0 flex items-center justify-center shadow-xs">
                      {settingsData.ownerPhotoUrl ? (
                        <img
                          src={settingsData.ownerPhotoUrl}
                          alt={settingsData.ownerName || 'Owner Portrait'}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="text-center px-2">
                          <span className="font-editorial text-xl font-bold text-[#8C6040] block">VSV</span>
                          <span className="text-[9px] text-[#7D7369] uppercase tracking-wider block mt-0.5">Passport Slot</span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 space-y-3 w-full">
                      <div>
                        <label className="block text-xs font-semibold text-[#5C534B] mb-1">Owner / Founder Name</label>
                        <input
                          type="text"
                          value={settingsData.ownerName || ''}
                          onChange={(e) => setSettingsData({ ...settingsData, ownerName: e.target.value })}
                          placeholder="Vijay Shankar Verma"
                          className="w-full px-3 py-2 bg-[#FFFDF9] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] text-xs font-semibold rounded-xl shadow-xs transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{settingsData.ownerPhotoUrl ? 'Change Passport Photo' : 'Upload Passport Photo'}</span>
                          <input type="file" accept="image/*" onChange={handleOwnerPhotoUpload} className="hidden" />
                        </label>

                        {settingsData.ownerPhotoUrl && (
                          <button
                            type="button"
                            onClick={() => setSettingsData({ ...settingsData, ownerPhotoUrl: '' })}
                            className="px-3 py-2 bg-[#F9ECEA] text-[#8E3E33] border border-[#E5C5BF] text-xs font-semibold rounded-xl hover:bg-[#8E3E33] hover:text-white transition-colors"
                          >
                            Remove Photo
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C534B] mb-1">Legal Business Name</label>
                    <input
                      type="text"
                      value={settingsData.businessName}
                      onChange={(e) => setSettingsData({ ...settingsData, businessName: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5C534B] mb-1">Brand Name</label>
                    <input
                      type="text"
                      value={settingsData.brandName}
                      onChange={(e) => setSettingsData({ ...settingsData, brandName: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C534B] mb-1">
                      Direct Calling Phone Number
                    </label>
                    <input
                      type="text"
                      value={settingsData.phoneNumber}
                      onChange={(e) => setSettingsData({ ...settingsData, phoneNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5C534B] mb-1">
                      WhatsApp Enquiry Number (with country code)
                    </label>
                    <input
                      type="text"
                      value={settingsData.whatsappNumber}
                      onChange={(e) => setSettingsData({ ...settingsData, whatsappNumber: e.target.value })}
                      placeholder="e.g. 919977330952"
                      className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C534B] mb-1">Official Email Address</label>
                    <input
                      type="email"
                      value={settingsData.email}
                      onChange={(e) => setSettingsData({ ...settingsData, email: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5C534B] mb-1">GST Identification Number</label>
                    <input
                      type="text"
                      value={settingsData.gstNumber}
                      onChange={(e) => setSettingsData({ ...settingsData, gstNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">Registered Factory / Office Address</label>
                  <input
                    type="text"
                    value={settingsData.registeredAddress}
                    onChange={(e) => setSettingsData({ ...settingsData, registeredAddress: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">Operating Hours</label>
                  <input
                    type="text"
                    value={settingsData.workingHours}
                    onChange={(e) => setSettingsData({ ...settingsData, workingHours: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">About Summary</label>
                  <textarea
                    rows="3"
                    value={settingsData.aboutSummary}
                    onChange={(e) => setSettingsData({ ...settingsData, aboutSummary: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none resize-none"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] font-bold text-xs rounded-xl shadow flex items-center gap-1.5 transition-colors"
                  >
                    <Save className="w-4 h-4 text-[#CFA788]" /> Save Business Information
                  </button>
                </div>

              </form>
            </div>
          )}

          {/* TAB 6: ACCOUNT & ACCESS MANAGEMENT */}
          {activeTab === 'account' && (
            <div className="space-y-8 max-w-4xl">
              <div>
                <h2 className="font-editorial text-3xl font-bold text-[#2B2522]">Account &amp; Access Control</h2>
                <p className="text-xs text-[#675E55] mt-1">
                  Change your current admin username or password, and create additional Admin or Staff login accounts.
                </p>
              </div>

              {/* Section A: Update My Credentials */}
              <form onSubmit={handleUpdateCredentials} className="bg-[#FFFDF9] p-6 rounded-2xl border border-[#DFD6C7] space-y-5 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#EFE8DC] pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#F3ECE3] border border-[#E4D6C5] flex items-center justify-center text-[#8C6040]">
                      <KeyRound className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#2D2724]">Update My Login Credentials</h3>
                      <p className="text-[11px] text-[#7D7369]">
                        Signed in as <strong className="text-[#2D2724]">{user?.username || 'admin'}</strong>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C534B] mb-1">Current Password *</label>
                    <input
                      type="password"
                      required
                      value={credForm.currentPassword}
                      onChange={(e) => setCredForm({ ...credForm, currentPassword: e.target.value })}
                      placeholder="Verify current password"
                      className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C534B] mb-1">Username</label>
                    <input
                      type="text"
                      minLength={3}
                      value={credForm.newUsername}
                      onChange={(e) => setCredForm({ ...credForm, newUsername: e.target.value })}
                      placeholder="New username (min 3 chars)"
                      className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C534B] mb-1">Recovery Email (optional)</label>
                    <input
                      type="email"
                      value={credForm.newEmail}
                      onChange={(e) => setCredForm({ ...credForm, newEmail: e.target.value })}
                      placeholder="admin@wrapexpert.in"
                      className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C534B] mb-1">New Password (leave blank to keep)</label>
                    <input
                      type="password"
                      minLength={6}
                      value={credForm.newPassword}
                      onChange={(e) => setCredForm({ ...credForm, newPassword: e.target.value })}
                      placeholder="Min 6 characters"
                      className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C534B] mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      value={credForm.confirmPassword}
                      onChange={(e) => setCredForm({ ...credForm, confirmPassword: e.target.value })}
                      placeholder="Re-enter new password"
                      className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] font-bold text-xs rounded-xl shadow flex items-center gap-1.5 transition-colors"
                  >
                    <Save className="w-4 h-4 text-[#CFA788]" /> Update My Username &amp; Password
                  </button>
                </div>
              </form>

              {/* Section B: Team Logins & New Accounts (Admins only) */}
              {usersForbidden ? (
                <div className="bg-[#F3EDE2] p-5 rounded-2xl border border-[#DFD6C7] text-xs text-[#675E55]">
                  Additional account creation and user management is restricted to <strong className="text-[#2D2724]">Administrator</strong> accounts.
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Add New Account Form */}
                  <form onSubmit={handleCreateUser} className="lg:col-span-5 bg-[#FFFDF9] p-6 rounded-2xl border border-[#DFD6C7] space-y-4 shadow-xs">
                    <div className="flex items-center gap-2 border-b border-[#EFE8DC] pb-3">
                      <UserPlus className="w-4 h-4 text-[#8C6040]" />
                      <h3 className="text-sm font-bold text-[#2D2724]">Add New Login Account</h3>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C534B] mb-1">Username *</label>
                      <input
                        type="text"
                        required
                        minLength={3}
                        value={newUserForm.username}
                        onChange={(e) => setNewUserForm({ ...newUserForm, username: e.target.value })}
                        placeholder="e.g., manager or vijay"
                        className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C534B] mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        value={newUserForm.email}
                        onChange={(e) => setNewUserForm({ ...newUserForm, email: e.target.value })}
                        placeholder="staff@wrapexpert.in"
                        className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C534B] mb-1">Password *</label>
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={newUserForm.password}
                        onChange={(e) => setNewUserForm({ ...newUserForm, password: e.target.value })}
                        placeholder="Min 6 characters"
                        className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C534B] mb-1">Access Role</label>
                      <select
                        value={newUserForm.role}
                        onChange={(e) => setNewUserForm({ ...newUserForm, role: e.target.value })}
                        className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                      >
                        <option value="ROLE_STAFF">Staff Manager (Catalogue &amp; Enquiries)</option>
                        <option value="ROLE_ADMIN">Administrator (Full Access + User Control)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#8C6040] hover:bg-[#744D31] text-[#FFFDF9] font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" /> Create Login Account
                    </button>
                  </form>

                  {/* Existing Users List */}
                  <div className="lg:col-span-7 bg-[#FFFDF9] p-6 rounded-2xl border border-[#DFD6C7] space-y-4 shadow-xs">
                    <div className="flex items-center justify-between border-b border-[#EFE8DC] pb-3">
                      <h3 className="text-sm font-bold text-[#2D2724]">Authorized Accounts ({users.length})</h3>
                      <span className="text-[11px] text-[#7D7369]">Active logins for /admin/login</span>
                    </div>

                    <div className="space-y-3">
                      {users.map((u) => {
                        const isSelf = u.username === user?.username;
                        return (
                          <div key={u.id} className="p-3.5 rounded-xl bg-[#FBF8F3] border border-[#E3DBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-bold text-xs text-[#2D2724]">{u.username}</span>
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                  u.role === 'ROLE_ADMIN'
                                    ? 'bg-[#3D352E] text-[#FFFDF9]'
                                    : 'bg-[#F3ECE3] text-[#8C6040] border border-[#E4D6C5]'
                                }`}>
                                  {u.role === 'ROLE_ADMIN' ? 'Admin' : 'Staff'}
                                </span>
                                {isSelf && (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#EEF3ED] text-[#4E614D] border border-[#D4E0D2]">
                                    You
                                  </span>
                                )}
                                {!u.enabled && (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F9ECEA] text-[#8E3E33] border border-[#E5C5BF]">
                                    Disabled
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[#7D7369] mt-0.5">{u.email}</div>
                            </div>

                            <div className="flex items-center gap-1.5 flex-wrap">
                              <button
                                type="button"
                                onClick={() => { setResetPwTarget(u); setResetPwValue(''); }}
                                className="px-2.5 py-1 bg-[#F3EDE2] hover:bg-[#EAE1D3] text-[#2D2724] rounded-lg text-[11px] font-semibold border border-[#DFD6C7]"
                              >
                                Reset PW
                              </button>
                              {!isSelf && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleUser(u)}
                                    className="px-2.5 py-1 bg-[#F3EDE2] hover:bg-[#EAE1D3] text-[#5C534B] rounded-lg text-[11px] font-semibold border border-[#DFD6C7]"
                                  >
                                    {u.enabled ? 'Disable' : 'Enable'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteUser(u)}
                                    className="p-1.5 bg-[#F9ECEA] hover:bg-[#8E3E33] text-[#8E3E33] hover:text-[#FFFDF9] rounded-lg transition-colors border border-[#E5C5BF]"
                                    title="Delete Account"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {resetPwTarget && (
                      <form onSubmit={handleResetUserPassword} className="mt-4 p-4 rounded-xl bg-[#F3EDE2] border border-[#D8CEBE] space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#2D2724]">
                            Set New Password for &ldquo;{resetPwTarget.username}&rdquo;
                          </span>
                          <button type="button" onClick={() => setResetPwTarget(null)} className="text-xs text-[#7D7369] hover:text-[#2D2724]">
                            Cancel
                          </button>
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="password"
                            required
                            minLength={6}
                            value={resetPwValue}
                            onChange={(e) => setResetPwValue(e.target.value)}
                            placeholder="Enter new password (min 6 chars)"
                            className="flex-1 px-3 py-1.5 bg-[#FFFDF9] border border-[#DFD6C7] rounded-lg text-xs text-[#2D2724] focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="px-4 py-1.5 bg-[#3D352E] text-[#FFFDF9] rounded-lg text-xs font-bold"
                          >
                            Apply
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

        </main>
      </div>

      {/* PRODUCT ADD/EDIT MODAL */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2623]/65 backdrop-blur-xs overflow-y-auto">
          <div className="bg-[#FFFDF9] border border-[#DFD6C7] rounded-3xl max-w-4xl w-full p-6 sm:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-[#EFE8DC] pb-4">
              <h3 className="font-editorial text-2xl font-bold text-[#2B2522]">
                {editingProduct ? 'Edit Product Specifications & Images' : 'Add New Packaging Product'}
              </h3>
              <button onClick={() => setIsProductModalOpen(false)} className="text-[#7D7369] hover:text-[#2D2724]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    placeholder="e.g. 72 Metres Guaranteed Aluminium Foil"
                    className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">Category *</label>
                  <select
                    value={productForm.categoryId}
                    onChange={(e) => setProductForm({ ...productForm, categoryId: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C534B] mb-1">Short Tagline</label>
                <input
                  type="text"
                  value={productForm.shortTagline}
                  onChange={(e) => setProductForm({ ...productForm, shortTagline: e.target.value })}
                  placeholder="e.g. Full 72 Metres Guaranteed Length — Zero Shortage Heavy Duty Roll"
                  className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C534B] mb-1">Full Description</label>
                <textarea
                  rows="3"
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Detailed commercial description, kitchen applications..."
                  className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none resize-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">Material Type</label>
                  <input
                    type="text"
                    value={productForm.materialType}
                    onChange={(e) => setProductForm({ ...productForm, materialType: e.target.value })}
                    placeholder="e.g. Food Grade Aluminium or 100% Organic Cellulose"
                    className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">Hygiene Grade / Coating</label>
                  <input
                    type="text"
                    value={productForm.gradeType}
                    onChange={(e) => setProductForm({ ...productForm, gradeType: e.target.value })}
                    placeholder="e.g. Extra Hygiene Food Grade / OGR Coated"
                    className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-xs focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="flex items-center gap-2 text-xs text-[#5C534B] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.hasMetalCutter}
                    onChange={(e) => setProductForm({ ...productForm, hasMetalCutter: e.target.checked })}
                    className="rounded border-[#DFD6C7] accent-[#8C6040]"
                  />
                  <span>Has Built-in Metal Cutter</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-[#5C534B] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.foodGrade}
                    onChange={(e) => setProductForm({ ...productForm, foodGrade: e.target.checked })}
                    className="rounded border-[#DFD6C7] accent-[#4E614D]"
                  />
                  <span>Food Safety Certified</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-[#5C534B] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.featured}
                    onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                    className="rounded border-[#DFD6C7] accent-[#3D352E]"
                  />
                  <span>Feature on Homepage</span>
                </label>
              </div>

              {/* Variants Section */}
              <div className="border-t border-[#EFE8DC] pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#2D2724] uppercase tracking-wider">Product Variants &amp; Sizes</span>
                  <button
                    type="button"
                    onClick={addVariantField}
                    className="text-xs font-semibold text-[#8C6040] hover:text-[#2D2724] flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Size Variant
                  </button>
                </div>

                {productForm.variants.map((v, idx) => (
                  <div key={idx} className="bg-[#F3EDE2] p-3 rounded-xl border border-[#DFD6C7] space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#8C6040]">Variant #{idx + 1}</span>
                      {productForm.variants.length > 1 && (
                        <button type="button" onClick={() => removeVariantField(idx)} className="text-[#8E3E33] hover:underline font-medium">
                          Remove
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <input
                        type="text"
                        placeholder="Variant Name"
                        value={v.variantName}
                        onChange={(e) => {
                          const updated = [...productForm.variants];
                          updated[idx].variantName = e.target.value;
                          setProductForm({ ...productForm, variants: updated });
                        }}
                        className="px-2 py-1.5 bg-[#FFFDF9] border border-[#DFD6C7] rounded-lg text-[#2D2724]"
                      />
                      <input
                        type="text"
                        placeholder="Length (e.g. 72 Meters)"
                        value={v.rollLength || ''}
                        onChange={(e) => {
                          const updated = [...productForm.variants];
                          updated[idx].rollLength = e.target.value;
                          setProductForm({ ...productForm, variants: updated });
                        }}
                        className="px-2 py-1.5 bg-[#FFFDF9] border border-[#DFD6C7] rounded-lg text-[#2D2724]"
                      />
                      <input
                        type="text"
                        placeholder="Width (e.g. 300 mm)"
                        value={v.rollWidth || ''}
                        onChange={(e) => {
                          const updated = [...productForm.variants];
                          updated[idx].rollWidth = e.target.value;
                          setProductForm({ ...productForm, variants: updated });
                        }}
                        className="px-2 py-1.5 bg-[#FFFDF9] border border-[#DFD6C7] rounded-lg text-[#2D2724]"
                      />
                      <input
                        type="text"
                        placeholder="Thickness (e.g. 11 Microns)"
                        value={v.thicknessMicrons || ''}
                        onChange={(e) => {
                          const updated = [...productForm.variants];
                          updated[idx].thicknessMicrons = e.target.value;
                          setProductForm({ ...productForm, variants: updated });
                        }}
                        className="px-2 py-1.5 bg-[#FFFDF9] border border-[#DFD6C7] rounded-lg text-[#2D2724]"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="Net/Gross Weight (e.g. 1 Kg Gross)"
                        value={v.grossWeight || v.netWeight || ''}
                        onChange={(e) => {
                          const updated = [...productForm.variants];
                          updated[idx].grossWeight = e.target.value;
                          setProductForm({ ...productForm, variants: updated });
                        }}
                        className="px-2 py-1.5 bg-[#FFFDF9] border border-[#DFD6C7] rounded-lg text-[#2D2724]"
                      />
                      <input
                        type="text"
                        placeholder="1 Box / Peti (e.g. 25 Rolls)"
                        value={v.boxPetiRolls || ''}
                        onChange={(e) => {
                          const updated = [...productForm.variants];
                          updated[idx].boxPetiRolls = e.target.value;
                          setProductForm({ ...productForm, variants: updated });
                        }}
                        className="px-2 py-1.5 bg-[#FFFDF9] border border-[#DFD6C7] rounded-lg text-[#2D2724]"
                      />
                      <input
                        type="text"
                        placeholder="Carton Packing Info"
                        value={v.bulkPackagingInfo || ''}
                        onChange={(e) => {
                          const updated = [...productForm.variants];
                          updated[idx].bulkPackagingInfo = e.target.value;
                          setProductForm({ ...productForm, variants: updated });
                        }}
                        className="px-2 py-1.5 bg-[#FFFDF9] border border-[#DFD6C7] rounded-lg text-[#2D2724]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Images Management with Interactive Drag-and-Drop Reordering */}
              <div className="border-t border-[#EFE8DC] pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#2D2724] uppercase tracking-wider block">
                      Product Images ({productForm.images.length})
                    </span>
                    <span className="text-[11px] text-[#7D7369]">
                      Drag and drop images into your preferred order. Position #1 is the Cover photo.
                    </span>
                  </div>
                  <label className="cursor-pointer px-3.5 py-2 bg-[#F3EDE2] hover:bg-[#EAE1D3] border border-[#DFD6C7] rounded-xl text-xs font-semibold text-[#2D2724] flex items-center gap-1.5 transition-colors">
                    <Upload className="w-3.5 h-3.5 text-[#8C6040]" /> Upload Image(s)
                    <input type="file" accept="image/*" multiple onChange={handleImageFileUpload} className="hidden" />
                  </label>
                </div>

                {productForm.images.length === 0 ? (
                  <div className="p-6 text-center bg-[#FBF8F3] border border-dashed border-[#DFD6C7] rounded-2xl text-xs text-[#8A7F74]">
                    No images uploaded yet. Click "Upload Image(s)" above to add product visuals.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {productForm.images.map((img, i) => (
                      <div
                        key={`${img.imageUrl}-${i}`}
                        draggable
                        onDragStart={() => handleImageDragStart(i)}
                        onDragOver={(e) => handleImageDragOver(e, i)}
                        onDragLeave={() => setDragOverImageIdx(null)}
                        onDrop={() => handleImageDrop(i)}
                        onDragEnd={() => { setDraggedImageIdx(null); setDragOverImageIdx(null); }}
                        className={`relative rounded-xl bg-[#F3EDE2] border-2 p-1.5 flex flex-col justify-between cursor-grab active:cursor-grabbing transition-all ${
                          draggedImageIdx === i
                            ? 'opacity-45 scale-95 border-[#A47551]'
                            : dragOverImageIdx === i
                              ? 'border-[#8C6040] ring-2 ring-[#A47551]/40 scale-[1.03]'
                              : i === 0
                                ? 'border-[#8C6040] shadow-xs'
                                : 'border-[#DFD6C7] hover:border-[#B8AA96]'
                        }`}
                      >
                        {/* Top Header Strip */}
                        <div className="flex items-center justify-between mb-1 px-0.5">
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#5C534B]">
                            <GripVertical className="w-3 h-3 text-[#8C6040]" />
                            #{i + 1}
                          </span>
                          {i === 0 && (
                            <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#3D352E] text-[#FFFDF9]">
                              Cover
                            </span>
                          )}
                        </div>

                        {/* Image Thumb */}
                        <div className="w-full h-24 rounded-lg bg-white border border-[#EAE1D3] overflow-hidden flex items-center justify-center p-1">
                          <img src={img.imageUrl} alt="" className="w-full h-full object-contain pointer-events-none" />
                        </div>

                        {/* Quick Controls Bar */}
                        <div className="flex items-center justify-between gap-1 mt-1.5 pt-1 border-t border-[#E3DBD0]">
                          <div className="flex items-center gap-0.5">
                            <button
                              type="button"
                              disabled={i === 0}
                              onClick={() => handleMoveImage(i, i - 1)}
                              className="p-1 rounded bg-[#FFFDF9] border border-[#DFD6C7] text-[#5C534B] hover:text-[#2D2724] disabled:opacity-30"
                              title="Move Left"
                            >
                              <ArrowLeft className="w-2.5 h-2.5" />
                            </button>
                            <button
                              type="button"
                              disabled={i === productForm.images.length - 1}
                              onClick={() => handleMoveImage(i, i + 1)}
                              className="p-1 rounded bg-[#FFFDF9] border border-[#DFD6C7] text-[#5C534B] hover:text-[#2D2724] disabled:opacity-30"
                              title="Move Right"
                            >
                              <ArrowRight className="w-2.5 h-2.5" />
                            </button>
                          </div>

                          {i !== 0 && (
                            <button
                              type="button"
                              onClick={() => handleSetAsCover(i)}
                              className="text-[9px] font-bold text-[#8C6040] hover:underline inline-flex items-center gap-0.5"
                              title="Make Cover Image"
                            >
                              <Star className="w-2.5 h-2.5" /> Cover
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleRemoveImage(i)}
                            className="p-1 rounded bg-[#F9ECEA] text-[#8E3E33] hover:bg-[#8E3E33] hover:text-white transition-colors"
                            title="Delete Image"
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-[#EFE8DC] pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 border border-[#DFD6C7] text-[#5C534B] hover:bg-[#F3EDE2] rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] font-bold text-xs rounded-xl shadow"
                >
                  Save Product
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* CATEGORY MODAL */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2623]/65 backdrop-blur-xs">
          <div className="bg-[#FFFDF9] border border-[#DFD6C7] rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EFE8DC] pb-3">
              <h3 className="font-editorial text-2xl font-bold text-[#2B2522]">
                {categoryForm.id ? 'Edit Category' : 'Add New Category'}
              </h3>
              <button onClick={() => setIsCategoryModalOpen(false)} className="text-[#7D7369] hover:text-[#2D2724]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#5C534B] font-semibold mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  placeholder="e.g. Aluminium Foil"
                  className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724]"
                />
              </div>

              <div>
                <label className="block text-[#5C534B] font-semibold mb-1">Description</label>
                <textarea
                  rows="3"
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] resize-none"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2 border border-[#DFD6C7] text-[#5C534B] hover:bg-[#F3EDE2] rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] font-bold rounded-xl"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
