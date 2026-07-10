import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getItems } from '../../api/itemsApi';
import { getCategories } from '../../api/categoriesApi';
import ResourceCard from '../../components/ResourceCard';
import SkeletonCard from '../../components/SkeletonCard';
import SearchBar from '../../components/SearchBar';
import Pagination from '../../components/Pagination';
import EmptyState from '../../components/EmptyState';
import { BsSliders, BsXCircle } from 'react-icons/bs';

const PAGE_SIZE = 9;

export default function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems]       = useState([]);
  const [categories, setCats]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [page, setPage]         = useState(1);

  const keyword    = searchParams.get('keyword') || '';
  const categoryId = searchParams.get('categoryId') || '';

  const fetchItems = useCallback(() => {
    setLoading(true);
    const params = {};
    if (keyword)    params.keyword    = keyword;
    if (categoryId) params.categoryId = categoryId;
    getItems(params)
      .then((r) => setItems(r.data))
      .catch(() => setItems([]))
      .finally(() => { setLoading(false); setPage(1); });
  }, [keyword, categoryId]);

  useEffect(() => {
    document.title = 'Browse Resources – ShareNest';
    getCategories().then((r) => setCats(r.data)).catch(() => {});
  }, []);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const totalPages = Math.ceil(items.length / PAGE_SIZE);
  const pageItems  = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const updateParam = (key, val) => {
    const next = new URLSearchParams(searchParams);
    val ? next.set(key, val) : next.delete(key);
    setSearchParams(next);
  };

  const hasFilters = keyword || categoryId;

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      <div style={{ background:'linear-gradient(135deg,var(--secondary),#1E293B)', padding:'3rem 0 2rem' }}>
        <div className="container-xl">
          <h1 style={{ color:'#fff', fontWeight:800, fontSize:'2rem', marginBottom:'.5rem' }}>Browse Resources</h1>
          <p style={{ color:'rgba(255,255,255,.6)', marginBottom:0 }}>
            {loading ? 'Searching…' : `${items.length} resource${items.length !== 1 ? 's' : ''} available`}
          </p>
        </div>
      </div>

      <div className="container-xl py-4">
        <div className="sn-card p-3 mb-4">
          <div className="row g-3 align-items-center">
            <div className="col-md-6">
              <SearchBar id="browse-search" value={keyword} onChange={(v) => updateParam('keyword', v)} placeholder="Search by title or location…" />
            </div>
            <div className="col-md-4">
              <div className="d-flex align-items-center gap-2">
                <BsSliders className="text-muted" />
                <select className="form-select" id="browse-category"
                  value={categoryId} onChange={(e) => updateParam('categoryId', e.target.value)}>
                  <option value="">All Categories</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>
            <div className="col-md-2">
              {hasFilters && (
                <button className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-1"
                  onClick={() => setSearchParams({})} id="clear-filters">
                  <BsXCircle /> Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="row g-4">
            {Array.from({ length: PAGE_SIZE }).map((_, i) => (
              <div key={i} className="col-sm-6 col-lg-4"><SkeletonCard /></div>
            ))}
          </div>
        ) : pageItems.length === 0 ? (
          <EmptyState icon="🔍" title="No resources found"
            text={hasFilters ? 'Try adjusting your search or clearing filters.' : 'No resources available right now.'}
            action={hasFilters ? <button className="btn btn-outline-primary" onClick={() => setSearchParams({})}>Clear Filters</button> : null}
          />
        ) : (
          <>
            <div className="row g-4">
              {pageItems.map((item) => (
                <div key={item.id} className="col-sm-6 col-lg-4"><ResourceCard item={item} /></div>
              ))}
            </div>
            {totalPages > 1 && (
              <div className="mt-5">
                <Pagination currentPage={page} totalPages={totalPages}
                  onPageChange={(p) => { setPage(p); window.scrollTo({ top:0, behavior:'smooth' }); }} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
