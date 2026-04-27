import { createClient } from '@sanity/client';

const client = createClient({
  projectId: 'zm52o83c',
  dataset: 'production',
  apiVersion: '2024-03-25',
  useCdn: false
});

async function checkPosts() {
  try {
    const allDocs = await client.fetch('*[_type == "blogPost"]{_id, _type, title, status, categories}');
    console.log('Total blogPost docs:', allDocs.length);
    allDocs.forEach((d, i) => {
      console.log(`${i + 1}. ID: ${d._id} | Type: ${d._type} | Title: ${d.title} | Status: ${d.status} | Categories: ${JSON.stringify(d.categories)}`);
    });
    
    // Also check for ANY docs just in case
    const totalCount = await client.fetch('count(*)');
    console.log('Total docs in dataset:', totalCount);
    
    // Check for other potential types
    const types = await client.fetch('array::unique(*._type)');
    console.log('Available types:', types.join(', '));
  } catch (err) {
    console.error('Error:', err);
  }
}

checkPosts();
