using ElectronicStoreApi.Models;
using ElectronicStoreApi.Repositories.Interfaces;
using Microsoft.AspNetCore.Mvc;
using AutoMapper;
using ElectronicStoreApi.DTOs.Product;
using Microsoft.AspNetCore.Authorization;

namespace ElectronicStoreApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        // مرجع Repository
        private readonly IProductRepository _repository;

        // Constructor
        private readonly IMapper _mapper;

        public ProductsController(
            IProductRepository repository,
            IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        // جلب جميع المنتجات
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var products =
    await _repository.GetAllAsync();

            var result =
                _mapper.Map<List<ProductDto>>(products);

            return Ok(result);
        }

        // جلب منتج بواسطة المعرف
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var product =
    await _repository.GetByIdAsync(id);

            if (product == null)
                return NotFound();

            var result =
                _mapper.Map<ProductDto>(product);

            return Ok(result);
        }

        // إضافة منتج
        [Authorize(Roles ="Admin")]
        [HttpPost]
        public async Task<IActionResult> Create(
    CreateProductDto dto)
        {
            // تحويل DTO إلى Product
            var product =
                _mapper.Map<Product>(dto);

            await _repository.CreateAsync(product);

            // تحويل Product إلى ProductDto
            var result =
                _mapper.Map<ProductDto>(product);

            return Ok(result);
        }

        // تعديل منتج
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(
            int id,
            Product product)
        {
            var result =
                await _repository.UpdateAsync(
                    id,
                    product);

            if (result == null)
                return NotFound();

            return Ok(result);
        }
        [Authorize(Roles = "Admin")]
        // حذف منتج
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted =
                await _repository.DeleteAsync(id);

            if (!deleted)
                return NotFound();

            return Ok();
        }
    }
}