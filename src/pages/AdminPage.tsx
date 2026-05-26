import { RoleLayout } from '../components/RoleLayout';
import { ProductsAdminPanel } from '../components/ProductsAdminPanel';

export function AdminPage() {
  return (
    <RoleLayout title="Admin">
      <ProductsAdminPanel />
    </RoleLayout>
  );
}
