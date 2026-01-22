export const HACKER_SAMPLES = {
  js: `/** @license React v18.2.0 * fiber.reconciler.js */
function workLoopSync() {
  while (workInProgress !== null) { performUnitOfWork(workInProgress); }
}
function beginWork(current, workInProgress, renderLanes) {
  if (current !== null) {
    const oldProps = current.memoizedProps;
    const newProps = workInProgress.pendingProps;
    if (oldProps !== newProps || hasContextChanged()) {
      didReceiveUpdate = true;
    } else {
      const hasScheduledUpdateOrContext = checkScheduledUpdateOrContext(current, renderLanes);
      if (!hasScheduledUpdateOrContext && (workInProgress.flags & DidCapture) === NoFlags) {
        didReceiveUpdate = false;
        return attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress, renderLanes);
      }
    }
  }
  workInProgress.lanes = NoLanes;
  switch (workInProgress.tag) {
    case IndeterminateComponent: return mountIndeterminateComponent(current, workInProgress, workInProgress.type, renderLanes);
    case LazyComponent: return mountLazyComponent(current, workInProgress, workInProgress.elementType, renderLanes);
    case FunctionComponent: return updateFunctionComponent(current, workInProgress, workInProgress.type, newProps, renderLanes);
  }
}`,
  cpp: `/* EXT4 Filesystem Driver - inode.c (Linux Kernel) */
static int ext4_wait_for_tail_page_commit(struct inode *inode, loff_t offset) {
    struct address_space *mapping = inode->i_mapping;
    struct page *page;
    unsigned long index = offset >> PAGE_SHIFT;
    int ret = 0;
    if (offset & (PAGE_SIZE - 1)) {
        page = find_lock_page(mapping, index);
        if (page) {
            if (PageWriteback(page)) ret = wait_on_page_writeback(page);
            unlock_page(page);
            put_page(page);
        }
    }
    return ret;
}
int ext4_getattr(struct user_namespace *mnt_userns, const struct path *path, struct kstat *stat) {
    struct inode *inode = d_inode(path->dentry);
    generic_fillattr(mnt_userns, inode, stat);
    stat->result_mask |= STATX_BTIME;
    stat->btime = EXT4_I(inode)->i_crtime;
    return 0;
}`,
  python: `# TensorFlow Core Implementation - training_ops.py
@tf_export("raw_ops.ResourceApplyGradientDescent")
def resource_apply_gradient_descent(var, alpha, delta, use_locking=False, name=None):
    r"""Updates 'var' by subtracting 'alpha' * 'delta' from it.
    Args:
      var: A 'Tensor' of type 'resource'.
      alpha: A 'Tensor'. Must be one of the following types: 'float32', 'float64'.
      delta: A 'Tensor'. Must have the same type as 'alpha'.
      use_locking: An optional 'bool'. Defaults to 'False'.
    Returns:
      The created Operation.
    """
    _ctx = _context._context or _context.context()
    if _ctx is not None and _ctx._thread_local_data.is_eager:
        try:
            _result = _pywrap_extended_ops.TFE_Py_FastPathExecute(
                _ctx, "ResourceApplyGradientDescent", name, var, alpha, delta)
            return _result
        except _core._NotOkStatusException as e:
            _ops.raise_from_not_ok_status(e, name)`,
};
