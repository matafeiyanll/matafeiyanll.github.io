// Markup only; editable records live in data/.
window.SEDS.templates["bugs"] = `
<section data-page="bugs" hidden>
<div class="page-title">
<p class="eyebrow">BUGS IN THE WILD</p>
<h1 id="bugs-title">漏洞列表</h1>
<p data-zh="真实系统中的问题发现、确认与修复记录。" data-en="Bug reports, confirmations and fixes in real-world systems.">真实系统中的问题发现、确认与修复记录。</p>
</div>
<div class="toolbar bugs-toolbar">
<label class="search">
<span data-zh="搜索" data-en="Search">搜索</span>
<input id="bug-search" type="search" placeholder="Bug ID / DBMS / Method" aria-label="搜索漏洞 Search bugs">
</label>
<label>
<span data-zh="研究工具" data-en="Method">研究工具</span>
<select id="bug-method">
</select>
</label>
<label>
<span data-zh="数据库" data-en="Database">数据库</span>
<select id="bug-program">
</select>
</label>
<label>
<span data-zh="状态" data-en="Status">状态</span>
<select id="bug-status">
</select>
</label>
<button id="reset-bugs" data-zh="重置" data-en="Reset">重置</button>
</div>
<div class="table-meta">
<span id="bug-count" role="status">
</span>
<a href="../founded%20bug/" data-zh="原始漏洞页面与数据下载" data-en="Original tracker & downloads">原始漏洞页面与数据下载</a>
</div>
<div class="table-scroll">
<table>
<thead>
<tr>
<th>Bug ID</th>
<th>DBMS</th>
<th data-zh="类型" data-en="Type">类型</th>
<th data-zh="状态" data-en="Status">状态</th>
<th data-zh="工具" data-en="Method">工具</th>
<th data-zh="报告" data-en="Report">报告</th>
</tr>
</thead>
<tbody id="bug-rows">
</tbody>
</table>
</div>
<div class="pagination">
<button id="prev-bugs" data-zh="上一页" data-en="Previous">上一页</button>
<span id="bug-page">
</span>
<button id="next-bugs" data-zh="下一页" data-en="Next">下一页</button>
</div>
</section>
`;
