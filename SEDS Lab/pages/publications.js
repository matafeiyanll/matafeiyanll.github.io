// Markup only; editable records live in data/.
window.SEDS.templates["publications"] = `
<section data-page="publications" hidden>
<div class="page-title">
<p class="eyebrow">PUBLICATIONS & PATENTS</p>
<h1 data-zh="科研成果" data-en="Publications & patents">科研成果</h1>
</div>
<div class="toolbar" id="publication-filters">
<label>
<span data-zh="成果类型" data-en="Type">成果类型</span>
<select id="pub-type">
<option value="all" data-zh="全部类型" data-en="All types">全部类型</option>
<option value="conference" data-zh="会议" data-en="Conference">会议</option>
<option value="journal" data-zh="期刊" data-en="Journal">期刊</option>
<option value="patent" data-zh="专利" data-en="Patent">专利</option>
</select>
</label>
<label>
<span data-zh="发表状态" data-en="Status">发表状态</span>
<select id="pub-status">
<option value="all" data-zh="全部状态" data-en="All statuses">全部状态</option>
<option value="accept">Accept</option>
<option value="review">Under Review</option>
</select>
</label>
</div>
<div id="publication-list">
</div>
</section>
`;
