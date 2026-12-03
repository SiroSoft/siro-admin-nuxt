<script setup lang="ts">
import { Edit, Trash2 } from "lucide-vue-next"
import DataTable from "~/components/data-table/DataTable.vue"
import Pagination from "~/components/data-table/Pagination.vue"
import Button from "~/components/ui/Button.vue"
import StatusBadge from "~/components/layout/StatusBadge.vue"
import EmptyState from "~/components/states/EmptyState.vue"
import ErrorState from "~/components/states/ErrorState.vue"
import DeleteDialog from "~/components/dialogs/DeleteDialog.vue"
import { useProducts, useDeleteProduct } from "~/composables/useProducts"
import type { Ref } from "vue"
import type { Product } from "~/types/product"
import { formatDate, formatNumber } from "~/utils"

interface Props {
  sortBy?: string
  sortOrder?: "asc" | "desc"
  params?: Record<string, unknown>
}

const props = withDefaults(defineProps<Props>(), {})

const emit = defineEmits<{
  edit: [product: Product]
  create: []
  sort: [key: string]
  pageChange: [page: number]
}>()

const deleteId = ref<number | null>(null)
const paramsRef = computed(() => props.params)
const { products, meta, isLoading, isError, refetch } = useProducts(paramsRef as Ref<Record<string, string | number | undefined>>)
const deleteMutation = useDeleteProduct()

const { t } = useI18n()
const columns = [
  { key: "id", label: t('common.id'), sortable: true },
  { key: "name", label: t('products.name'), sortable: true },
  { key: "price", label: t('products.price'), sortable: true },
  { key: "stock", label: t('products.stock'), sortable: true },
  { key: "sku", label: t('products.sku') },
  { key: "is_active", label: t('common.status') },
  { key: "created_at", label: t('users.createdAt'), sortable: true },
  { key: "actions", label: "" },
]
</script>

<template>
  <div v-if="isError">
    <ErrorState @retry="refetch()" />
  </div>
  <div v-else-if="!isLoading && products.length === 0">
    <EmptyState :title="t('common.noData')" :description="t('products.title')">
      <template #action>
        <Button @click="emit('create')">{{ t('products.create') }}</Button>
      </template>
    </EmptyState>
  </div>
  <div v-else>
    <DataTable
      :columns="columns"
      :data="products"
      :is-loading="isLoading"
      :sort-by="props.sortBy"
      :sort-order="props.sortOrder"
      @sort="emit('sort', $event)"
    >
      <template #cell-price="{ value }: { value: unknown }">
        <span class="font-medium">${{ formatNumber((value as number) ?? 0) }}</span>
      </template>
      <template #cell-stock="{ value }: { value: unknown }">
        <span :class="(value as number | undefined) !== undefined && (value as number) < 10 ? 'text-destructive font-medium' : ''">{{ (value as number) ?? 0 }}</span>
      </template>
      <template #cell-is_active="{ item }: { item: Product }">
        <StatusBadge :status="item.is_active ? 'active' : 'inactive'" />
      </template>
      <template #cell-created_at="{ value }: { value: unknown }">
        <span class="text-muted-foreground text-sm">{{ formatDate(value as string) }}</span>
      </template>
      <template #cell-actions="{ item }: { item: Product }">
        <div class="flex justify-end gap-1">
          <Button variant="ghost" size="icon" :aria-label="t('a11y.edit', { name: item.name ?? t('a11y.item') })" @click="emit('edit', item)">
            <Edit class="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" :aria-label="t('a11y.delete', { name: item.name ?? t('a11y.item') })" @click="deleteId = item.id ?? null">
            <Trash2 class="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </template>
    </DataTable>

    <Pagination
      v-if="meta"
      :current-page="meta.page"
      :last-page="meta.last_page"
      :total="meta.total"
      @page-change="emit('pageChange', $event)"
    />
  </div>

  <DeleteDialog
    :open="deleteId !== null"
    :is-pending="deleteMutation.isPending.value"
    @update:open="deleteId = null"
    @confirm="deleteId !== null && deleteMutation.mutate(deleteId, { onSettled: () => deleteId = null })"
  />
</template>
