using ElectronicStoreApi.Data;
using ElectronicStoreApi.DTOs.Category;
using ElectronicStoreApi.Models;
using ElectronicStoreApi.Repositories.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ElectronicStoreApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoriesController : ControllerBase
    {
        private readonly ICategoryRepository _repository;

        public CategoriesController(ICategoryRepository repository)
        {
            _repository = repository;
        }

        // ==========================================
        // جلب جميع التصنيفات (متاح للجميع)
        // ==========================================
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var categories = await _repository.GetAllAsync();
            return Ok(categories);
        }

        // ==========================================
        // إضافة تصنيف جديد (للمشرفين فقط)
        // ==========================================
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> Create(Category category)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var result = await _repository.CreateAsync(category);
            return Ok(result);
        }

        // ==========================================
        // حذف تصنيف (للمشرفين فقط)
        // ==========================================
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _repository.DeleteAsync(id);

            if (!deleted)
                return NotFound();

            return Ok();
        }
    }
}