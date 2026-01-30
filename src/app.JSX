    
// import { useState, useEffect } from 'react'
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Label } from '@/components/ui/label'
// import { Textarea } from '@/components/ui/textarea'
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
// import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
// import { Badge } from '@/components/ui/badge'
// import { 
//   Package, 
//   FolderOpen, 
//   ShoppingCart, 
//   TrendingUp, 
//   Plus, 
//   Search, 
//   MoreVertical, 
//   Edit, 
//   Trash2,
//   AlertCircle,
//   CheckCircle,
//   Clock,
//   DollarSign
// } from 'lucide-react'
// import { useToast } from '@/hooks/use-toast'

// interface Product {
//   id: string
//   name: string
//   price: number
//   description: string
//   image: string
//   categoryId: string
//   categoryName: string
//   stock: number
//   createdAt: Date
// }

// interface Category {
//   id: string
//   name: string
//   createdAt: Date
// }

// interface Order {
//   id: string
//   customerName: string
//   customerPhone: string
//   customerAddress: string
//   totalAmount: number
//   status: 'pending' | 'processing' | 'completed' | 'cancelled'
//   items: any[]
//   createdAt: Date
// }

// type AdminTab = 'overview' | 'products' | 'categories' | 'orders'

// interface AddProductDialogProps {
//   categories: Category[]
//   onProductAdded: () => void
// }

// function AddProductDialog({ categories, onProductAdded }: AddProductDialogProps) {
//   const [open, setOpen] = useState(false)
//   const [name, setName] = useState('')
//   const [price, setPrice] = useState('')
//   const [description, setDescription] = useState('')
//   const [categoryId, setCategoryId] = useState('')
//   const [stock, setStock] = useState('10')
//   const [image, setImage] = useState<File | null>(null)
//   const [loading, setLoading] = useState(false)
//   const { toast } = useToast()

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (!name || !price || !categoryId || !image) {
//       toast({
//         variant: 'destructive',
//         title: 'Error',
//         description: 'Please fill in all required fields',
//       })
//       return
//     }

//     setLoading(true)

//     try {
//       // Upload image
//       const formData = new FormData()
//       formData.append('file', image)

//       const uploadRes = await fetch('/api/upload', {
//         method: 'POST',
//         body: formData,
//       })

//       if (!uploadRes.ok) {
//         throw new Error('Failed to upload image')
//       }

//       const { url: imageUrl } = await uploadRes.json()

//       // Create product
//       const productRes = await fetch('/api/admin/products', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           name,
//           price: Number(price),
//           description,
//           categoryId,
//           stock: Number(stock),
//           image: imageUrl,
//         }),
//       })

//       if (!productRes.ok) {
//         throw new Error('Failed to create product')
//       }

//       toast({
//         title: 'Success',
//         description: 'Product added successfully',
//       })

//       setOpen(false)
//       onProductAdded()
//       setName('')
//       setPrice('')
//       setDescription('')
//       setCategoryId('')
//       setStock('10')
//       setImage(null)
//     } catch (error) {
//       toast({
//         variant: 'destructive',
//         title: 'Error',
//         description: error instanceof Error ? error.message : 'Failed to add product',
//       })
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>
//         <Button size="sm">
//           <Plus className="mr-2 h-4 w-4" />
//           Add Product
//         </Button>
//       </DialogTrigger>
//       <DialogContent className="max-w-md">
//         <DialogHeader>
//           <DialogTitle>Add New Product</DialogTitle>
//           <DialogDescription>
//             Add a new product to your store
//           </DialogDescription>
//         </DialogHeader>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <Label htmlFor="name">Product Name *</Label>
//             <Input
//               id="name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//           </div>

//           <div>
//             <Label htmlFor="price">Price *</Label>
//             <Input
//               id="price"
//               type="number"
//               step="0.01"
//               value={price}
//               onChange={(e) => setPrice(e.target.value)}
//               required
//             />
//           </div>

//           <div>
//             <Label htmlFor="category">Category *</Label>
//             <Select value={categoryId} onValueChange={setCategoryId} required>
//               <SelectTrigger>
//                 <SelectValue placeholder="Select category" />
//               </SelectTrigger>
//               <SelectContent>
//                 {categories.map((cat) => (
//                   <SelectItem key={cat.id} value={cat.id}>
//                     {cat.name}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>

//           <div>
//             <Label htmlFor="stock">Stock *</Label>
//             <Input
//               id="stock"
//               type="number"
//               value={stock}
//               onChange={(e) => setStock(e.target.value)}
//               required
//             />
//           </div>

//           <div>
//             <Label htmlFor="description">Description</Label>
//             <Textarea
//               id="description"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               rows={3}
//             />
//           </div>

//           <div>
//             <Label htmlFor="image">Product Image *</Label>
//             <Input
//               id="image"
//               type="file"
//               accept="image/*"
//               onChange={(e) => setImage(e.target.files?.[0] || null)}
//               required
//             />
//           </div>

//           <DialogFooter>
//             <Button type="submit" disabled={loading}>
//               {loading ? 'Adding...' : 'Add Product'}
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   )
// }

// interface AddCategoryDialogProps {
//   onCategoryAdded: () => void
// }

// function AddCategoryDialog({ onCategoryAdded }: AddCategoryDialogProps) {
//   const [open, setOpen] = useState(false)
//   const [name, setName] = useState('')
//   const [loading, setLoading] = useState(false)
//   const { toast } = useToast()

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (!name.trim()) {
//       toast({
//         variant: 'destructive',
//         title: 'Error',
//         description: 'Category name is required',
//       })
//       return
//     }

//     setLoading(true)

//     try {
//       const res = await fetch('/api/admin/categories', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ name }),
//       })

//       if (!res.ok) {
//         throw new Error('Failed to create category')
//       }

//       toast({
//         title: 'Success',
//         description: 'Category added successfully',
//       })

//       setOpen(false)
//       onCategoryAdded()
//       setName('')
//     } catch (error) {
//       toast({
//         variant: 'destructive',
//         title: 'Error',
//         description: error instanceof Error ? error.message : 'Failed to add category',
//       })
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>
//         <Button size="sm">
//           <Plus className="mr-2 h-4 w-4" />
//           Add Category
//         </Button>
//       </DialogTrigger>
//       <DialogContent className="max-w-md">
//         <DialogHeader>
//           <DialogTitle>Add New Category</DialogTitle>
//           <DialogDescription>
//             Add a new product category
//           </DialogDescription>
//         </DialogHeader>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <Label htmlFor="name">Category Name *</Label>
//             <Input
//               id="name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//           </div>

//           <DialogFooter>
//             <Button type="submit" disabled={loading}>
//               {loading ? 'Adding...' : 'Add Category'}
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   )
// }

// function getStatusBadge(status: string) {
//   switch (status) {
//     case 'pending':
//       return <Badge variant="outline" className="border-yellow-500 text-yellow-600"><Clock className="mr-1 h-3 w-3" /> Pending</Badge>
//     case 'processing':
//       return <Badge className="bg-blue-500"><AlertCircle className="mr-1 h-3 w-3" /> Processing</Badge>
//     case 'completed':
//       return <Badge className="bg-green-500"><CheckCircle className="mr-1 h-3 w-3" /> Completed</Badge>
//     case 'cancelled':
//       return <Badge variant="destructive"><AlertCircle className="mr-1 h-3 w-3" /> Cancelled</Badge>
//     default:
//       return <Badge>{status}</Badge>
//   }
// }

// export default function AdminDashboard() {
//   const [activeTab, setActiveTab] = useState<AdminTab>('overview')
//   const [products, setProducts] = useState<Product[]>([])
//   const [categories, setCategories] = useState<Category[]>([])
//   const [orders, setOrders] = useState<Order[]>([])
//   const [searchQuery, setSearchQuery] = useState('')
//   const [loading, setLoading] = useState(true)
//   const [stats, setStats] = useState({
//     totalProducts: 0,
//     totalCategories: 0,
//     totalOrders: 0,
//     totalRevenue: 0,
//   })

//   const { toast } = useToast()

//   const fetchDashboardData = async () => {
//     setLoading(true)
//     try {
//       // Fetch categories
//       const categoriesRes = await fetch('/api/admin/categories')
//       const categoriesData = await categoriesRes.json()
//       setCategories(categoriesData)

//       // Fetch products
//       const productsRes = await fetch('/api/admin/products')
//       const productsData = await productsRes.json()
//       setProducts(productsData)

//       // Fetch orders
//       const ordersRes = await fetch('/api/admin/orders')
//       const ordersData = await ordersRes.json()
//       setOrders(ordersData)

//       // Calculate stats
//       setStats({
//         totalProducts: productsData.length,
//         totalCategories: categoriesData.length,
//         totalOrders: ordersData.length,
//         totalRevenue: ordersData
//           .filter((order: Order) => order.status === 'completed')
//           .reduce((sum: number, order: Order) => sum + order.totalAmount, 0),
//       })
//     } catch (error) {
//       toast({
//         variant: 'destructive',
//         title: 'Error',
//         description: 'Failed to fetch dashboard data',
//       })
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchDashboardData()
//   }, [])

//   const handleDeleteProduct = async (id: string) => {
//     if (!confirm('Are you sure you want to delete this product?')) return

//     try {
//       const res = await fetch(`/api/admin/products/${id}`, {
//         method: 'DELETE',
//       })

//       if (!res.ok) {
//         throw new Error('Failed to delete product')
//       }

//       toast({
//         title: 'Success',
//         description: 'Product deleted successfully',
//       })

//       fetchDashboardData()
//     } catch (error) {
//       toast({
//         variant: 'destructive',
//         title: 'Error',
//         description: error instanceof Error ? error.message : 'Failed to delete product',
//       })
//     }
//   }

//   const handleDeleteCategory = async (id: string) => {
//     if (!confirm('Are you sure you want to delete this category? This will also affect products in this category.')) return

//     try {
//       const res = await fetch(`/api/admin/categories/${id}`, {
//         method: 'DELETE',
//       })

//       if (!res.ok) {
//         throw new Error('Failed to delete category')
//       }

//       toast({
//         title: 'Success',
//         description: 'Category deleted successfully',
//       })

//       fetchDashboardData()
//     } catch (error) {
//       toast({
//         variant: 'destructive',
//         title: 'Error',
//         description: error instanceof Error ? error.message : 'Failed to delete category',
//       })
//     }
//   }

//   const handleUpdateOrderStatus = async (orderId: string, status: string) => {
//     try {
//       const res = await fetch(`/api/admin/orders/${orderId}`, {
//         method: 'PATCH',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ status }),
//       })

//       if (!res.ok) {
//         throw new Error('Failed to update order status')
//       }

//       toast({
//         title: 'Success',
//         description: 'Order status updated',
//       })

//       fetchDashboardData()
//     } catch (error) {
//       toast({
//         variant: 'destructive',
//         title: 'Error',
//         description: error instanceof Error ? error.message : 'Failed to update order',
//       })
//     }
//   }

//   const filteredProducts = products.filter(product =>
//     product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     product.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
//   )

//   if (loading && activeTab === 'overview') {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
//           <p className="mt-4 text-muted-foreground">Loading dashboard...</p>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
//       {/* Header */}
//       <header className="bg-white dark:bg-gray-800 border-b sticky top-0 z-40">
//         <div className="container mx-auto px-4 py-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
//               <p className="text-sm text-muted-foreground">Manage your store</p>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="container mx-auto px-4 py-8">
//         <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as AdminTab)}>
//           <TabsList className="grid w-full grid-cols-4 mb-8">
//             <TabsTrigger value="overview">Overview</TabsTrigger>
//             <TabsTrigger value="products">Products</TabsTrigger>
//             <TabsTrigger value="categories">Categories</TabsTrigger>
//             <TabsTrigger value="orders">Orders</TabsTrigger>
//           </TabsList>

//           {/* Overview Tab */}
//           <TabsContent value="overview">
//             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//               <Card>
//                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                   <CardTitle className="text-sm font-medium">Total Products</CardTitle>
//                   <Package className="h-4 w-4 text-muted-foreground" />
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">{stats.totalProducts}</div>
//                   <p className="text-xs text-muted-foreground">Active products</p>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                   <CardTitle className="text-sm font-medium">Categories</CardTitle>
//                   <FolderOpen className="h-4 w-4 text-muted-foreground" />
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">{stats.totalCategories}</div>
//                   <p className="text-xs text-muted-foreground">Product categories</p>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                   <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
//                   <ShoppingCart className="h-4 w-4 text-muted-foreground" />
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">{stats.totalOrders}</div>
//                   <p className="text-xs text-muted-foreground">All orders</p>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                   <CardTitle className="text-sm font-medium">Revenue</CardTitle>
//                   <DollarSign className="h-4 w-4 text-muted-foreground" />
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">${stats.totalRevenue.toFixed(2)}</div>
//                   <p className="text-xs text-muted-foreground">Completed orders</p>
//                 </CardContent>
//               </Card>
//             </div>

//             {/* Recent Orders Preview */}
//             <Card className="mt-8">
//               <CardHeader>
//                 <CardTitle>Recent Orders</CardTitle>
//                 <CardDescription>Latest customer orders</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 {orders.length === 0 ? (
//                   <p className="text-center text-muted-foreground py-8">No orders yet</p>
//                 ) : (
//                   <Table>
//                     <TableHeader>
//                       <TableRow>
//                         <TableHead>Order ID</TableHead>
//                         <TableHead>Customer</TableHead>
//                         <TableHead>Amount</TableHead>
//                         <TableHead>Status</TableHead>
//                       </TableRow>
//                     </TableHeader>
//                     <TableBody>
//                       {orders.slice(0, 5).map((order) => (
//                         <TableRow key={order.id}>
//                           <TableCell className="font-mono text-xs">{order.id.slice(0, 8)}...</TableCell>
//                           <TableCell>{order.customerName}</TableCell>
//                           <TableCell>${order.totalAmount.toFixed(2)}</TableCell>
//                           <TableCell>{getStatusBadge(order.status)}</TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//                 )}
//               </CardContent>
//             </Card>
//           </TabsContent>

//           {/* Products Tab */}
//           <TabsContent value="products">
//             <Card>
//               <CardHeader>
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <CardTitle>Products</CardTitle>
//                     <CardDescription>Manage your product inventory</CardDescription>
//                   </div>
//                   <AddProductDialog categories={categories} onProductAdded={fetchDashboardData} />
//                 </div>
//               </CardHeader>
//               <CardContent>
//                 <div className="mb-4">
//                   <div className="relative">
//                     <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
//                     <Input
//                       placeholder="Search products..."
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className="pl-10"
//                     />
//                   </div>
//                 </div>

//                 <div className="max-h-[600px] overflow-y-auto">
//                   <Table>
//                     <TableHeader>
//                       <TableRow>
//                         <TableHead>Image</TableHead>
//                         <TableHead>Name</TableHead>
//                         <TableHead>Category</TableHead>
//                         <TableHead>Price</TableHead>
//                         <TableHead>Stock</TableHead>
//                         <TableHead className="text-right">Actions</TableHead>
//                       </TableRow>
//                     </TableHeader>
//                     <TableBody>
//                       {filteredProducts.length === 0 ? (
//                         <TableRow>
//                           <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
//                             No products found
//                           </TableCell>
//                         </TableRow>
//                       ) : (
//                         filteredProducts.map((product) => (
//                           <TableRow key={product.id}>
//                             <TableCell>
//                               <img
//                                 src={product.image}
//                                 alt={product.name}
//                                 className="w-12 h-12 object-cover rounded"
//                               />
//                             </TableCell>
//                             <TableCell className="font-medium">{product.name}</TableCell>
//                             <TableCell>
//                               <Badge variant="outline">{product.categoryName}</Badge>
//                             </TableCell>
//                             <TableCell>${product.price.toFixed(2)}</TableCell>
//                             <TableCell>
//                               <Badge variant={product.stock > 10 ? 'default' : 'destructive'}>
//                                 {product.stock}
//                               </Badge>
//                             </TableCell>
//                             <TableCell className="text-right">
//                               <Button
//                                 size="icon"
//                                 variant="ghost"
//                                 onClick={() => handleDeleteProduct(product.id)}
//                               >
//                                 <Trash2 className="h-4 w-4 text-red-500" />
//                               </Button>
//                             </TableCell>
//                           </TableRow>
//                         ))
//                       )}
//                     </TableBody>
//                   </Table>
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>

//           {/* Categories Tab */}
//           <TabsContent value="categories">
//             <Card>
//               <CardHeader>
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <CardTitle>Categories</CardTitle>
//                     <CardDescription>Manage product categories</CardDescription>
//                   </div>
//                   <AddCategoryDialog onCategoryAdded={fetchDashboardData} />
//                 </div>
//               </CardHeader>
//               <CardContent>
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Name</TableHead>
//                       <TableHead>Products Count</TableHead>
//                       <TableHead className="text-right">Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {categories.length === 0 ? (
//                       <TableRow>
//                         <TableCell colSpan={3} className="text-center text-muted-foreground py-8">
//                           No categories found
//                         </TableCell>
//                       </TableRow>
//                     ) : (
//                       categories.map((category) => {
//                         const productCount = products.filter(p => p.categoryId === category.id).length
//                         return (
//                           <TableRow key={category.id}>
//                             <TableCell className="font-medium">{category.name}</TableCell>
//                             <TableCell>{productCount}</TableCell>
//                             <TableCell className="text-right">
//                               <Button
//                                 size="icon"
//                                 variant="ghost"
//                                 onClick={() => handleDeleteCategory(category.id)}
//                               >
//                                 <Trash2 className="h-4 w-4 text-red-500" />
//                               </Button>
//                             </TableCell>
//                           </TableRow>
//                         )
//                       })
//                     )}
//                   </TableBody>
//                 </Table>
//               </CardContent>
//             </Card>
//           </TabsContent>

//           {/* Orders Tab */}
//           <TabsContent value="orders">
//             <Card>
//               <CardHeader>
//                 <CardTitle>Orders</CardTitle>
//                 <CardDescription>Manage customer orders</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="max-h-[600px] overflow-y-auto">
//                   <Table>
//                     <TableHeader>
//                       <TableRow>
//                         <TableHead>Order ID</TableHead>
//                         <TableHead>Customer</TableHead>
//                         <TableHead>Contact</TableHead>
//                         <TableHead>Items</TableHead>
//                         <TableHead>Amount</TableHead>
//                         <TableHead>Status</TableHead>
//                         <TableHead className="text-right">Actions</TableHead>
//                       </TableRow>
//                     </TableHeader>
//                     <TableBody>
//                       {orders.length === 0 ? (
//                         <TableRow>
//                           <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
//                             No orders yet
//                           </TableCell>
//                         </TableRow>
//                       ) : (
//                         orders.map((order) => (
//                           <TableRow key={order.id}>
//                             <TableCell className="font-mono text-xs">{order.id.slice(0, 8)}...</TableCell>
//                             <TableCell className="font-medium">{order.customerName}</TableCell>
//                             <TableCell>
//                               <div className="text-sm">
//                                 <div>{order.customerPhone}</div>
//                                 <div className="text-xs text-muted-foreground truncate max-w-[150px]">
//                                   {order.customerAddress}
//                                 </div>
//                               </div>
//                             </TableCell>
//                             <TableCell>
//                               <Badge variant="outline">{order.items.length} items</Badge>
//                             </TableCell>
//                             <TableCell className="font-semibold">${order.totalAmount.toFixed(2)}</TableCell>
//                             <TableCell>{getStatusBadge(order.status)}</TableCell>
//                             <TableCell className="text-right">
//                               <Select
//                                 value={order.status}
//                                 onValueChange={(value) => handleUpdateOrderStatus(order.id, value)}
//                               >
//                                 <SelectTrigger className="w-[130px]">
//                                   <SelectValue />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                   <SelectItem value="pending">Pending</SelectItem>
//                                   <SelectItem value="processing">Processing</SelectItem>
//                                   <SelectItem value="completed">Completed</SelectItem>
//                                   <SelectItem value="cancelled">Cancelled</SelectItem>
//                                 </SelectContent>
//                               </Select>
//                             </TableCell>
//                           </TableRow>
//                         ))
//                       )}
//                     </TableBody>
//                   </Table>
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>
//       </main>
//     </div>
//   )
// }
