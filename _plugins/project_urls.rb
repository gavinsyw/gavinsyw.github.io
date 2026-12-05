# Treat projects/ as a source folder, so projects/DRI/index.md publishes at /DRI/.
module ProjectRootUrl
  def url
    super.sub(%r{\A/projects/}, "/")
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  (site.pages + site.static_files).each do |entry|
    next if entry.is_a?(Jekyll::Page) && entry.permalink

    entry.extend(ProjectRootUrl) if entry.relative_path.delete_prefix("/").start_with?("projects/")
  end
end
